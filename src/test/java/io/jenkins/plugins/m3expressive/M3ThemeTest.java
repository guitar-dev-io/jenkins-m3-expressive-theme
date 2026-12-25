package io.jenkins.plugins.m3expressive;

import static org.hamcrest.MatcherAssert.assertThat;
import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.instanceOf;
import static org.hamcrest.Matchers.not;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

import hudson.ExtensionList;
import io.jenkins.plugins.casc.misc.ConfiguredWithCode;
import io.jenkins.plugins.casc.misc.JenkinsConfiguredWithCodeRule;
import io.jenkins.plugins.casc.misc.junit.jupiter.WithJenkinsConfiguredWithCode;
import io.jenkins.plugins.thememanager.ThemeManagerPageDecorator;
import org.htmlunit.Page;
import org.junit.jupiter.api.Test;

@WithJenkinsConfiguredWithCode
class M3ThemeTest {

    @Test
    @ConfiguredWithCode("configuration-as-code.yml")
    void themesCanBeSelectedWithConfigurationAsCode(JenkinsConfiguredWithCodeRule j) {
        var selection = ThemeManagerPageDecorator.get().getTheme();
        assertThat(selection.getLight(), instanceOf(SageLightTheme.class));
        assertThat(selection.getDark(), instanceOf(DuskDarkTheme.class));
    }

    @Test
    @ConfiguredWithCode("configuration-as-code.yml")
    void dashboardLoadsLayoutAssets(JenkinsConfiguredWithCodeRule j) throws Exception {
        try (var client = j.createWebClient().withJavaScriptEnabled(false)) {
            String html = client.goTo("").getWebResponse().getContentAsString();
            for (String asset : new String[] {"layout.css", "console.js", "stage-view.js", "dashboard.js"}) {
                assertThat(html, containsString("/plugin/m3-expressive-theme/" + asset));
            }
        }
    }

    @Test
    @ConfiguredWithCode("configuration-as-code.yml")
    void themeActionServesOnlyTheStylesheet(JenkinsConfiguredWithCodeRule j) throws Exception {
        // HtmlUnit cannot parse the async functions in the page scripts.
        try (var client =
                j.createWebClient().withJavaScriptEnabled(false).withThrowExceptionOnFailingStatusCode(false)) {
            Page css = client.goTo("theme-m3-expressive/theme.css", "text/css");
            assertThat(css.getWebResponse().getContentAsString(), containsString("m3-sage-dark"));

            Page other = client.getPage(j.getURL() + "theme-m3-expressive/layout.css");
            assertEquals(404, other.getWebResponse().getStatusCode());
            assertThat(other.getWebResponse().getContentAsString(), not(containsString("--md-primary")));
        }
    }

    @Test
    @ConfiguredWithCode("layouts-off.yml")
    void layoutsCanBeTurnedOff(JenkinsConfiguredWithCodeRule j) throws Exception {
        try (var client = j.createWebClient().withJavaScriptEnabled(false)) {
            String html = client.goTo("").getWebResponse().getContentAsString();
            assertThat(html, not(containsString("/plugin/m3-expressive-theme/")));
        }
    }

    @Test
    @ConfiguredWithCode("layouts-off.yml")
    void layoutSettingSurvivesReload(JenkinsConfiguredWithCodeRule j) {
        ExtensionList.lookupSingleton(LayoutDecorator.class).save();
        assertFalse(new LayoutDecorator().isEnabled());
    }
}
