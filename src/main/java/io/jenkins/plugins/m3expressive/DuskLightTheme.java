package io.jenkins.plugins.m3expressive;

import hudson.Extension;
import io.jenkins.plugins.thememanager.Theme;
import io.jenkins.plugins.thememanager.ThemeManagerFactory;
import org.jenkinsci.Symbol;
import org.kohsuke.stapler.DataBoundConstructor;

public class DuskLightTheme extends ThemeManagerFactory {

    @DataBoundConstructor
    public DuskLightTheme() {}

    @Override
    public Theme getTheme() {
        return Theme.builder()
                .withCssUrl(getCssUrl())
                .build();
    }

    @Extension
    @Symbol("m3DuskLight")
    public static class DescriptorImpl extends M3Descriptor {
        public DescriptorImpl() {
            super("m3-dusk-light", "M3 Dusk Light", "water-outline");
        }
    }
}
