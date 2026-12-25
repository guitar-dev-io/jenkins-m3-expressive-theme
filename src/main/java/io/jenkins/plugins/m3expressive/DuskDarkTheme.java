package io.jenkins.plugins.m3expressive;

import hudson.Extension;
import io.jenkins.plugins.thememanager.Theme;
import io.jenkins.plugins.thememanager.ThemeManagerFactory;
import org.jenkinsci.Symbol;
import org.kohsuke.stapler.DataBoundConstructor;

public class DuskDarkTheme extends ThemeManagerFactory {

    @DataBoundConstructor
    public DuskDarkTheme() {}

    @Override
    public Theme getTheme() {
        return Theme.builder()
                .withCssUrl(getCssUrl())
                .withProperty("ace-editor", "theme", "tomorrow_night")
                .withProperty("bootstrap", "theme", "dark")
                .withProperty("entra-id", "theme", "dark")
                .build();
    }

    @Extension
    @Symbol("m3DuskDark")
    public static class DescriptorImpl extends M3Descriptor {
        public DescriptorImpl() {
            super("m3-dusk-dark", "M3 Dusk Dark", "water-outline");
        }
    }
}
