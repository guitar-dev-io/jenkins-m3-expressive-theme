package io.jenkins.plugins.m3expressive;

import hudson.Extension;
import io.jenkins.plugins.thememanager.Theme;
import io.jenkins.plugins.thememanager.ThemeManagerFactory;
import org.jenkinsci.Symbol;
import org.kohsuke.stapler.DataBoundConstructor;

public class SageLightTheme extends ThemeManagerFactory {

    @DataBoundConstructor
    public SageLightTheme() {}

    @Override
    public Theme getTheme() {
        return Theme.builder()
                .withCssUrl(getCssUrl())
                .build();
    }

    @Extension
    @Symbol("m3SageLight")
    public static class DescriptorImpl extends M3Descriptor {
        public DescriptorImpl() {
            super("m3-sage-light", "M3 Sage Light", "leaf-outline");
        }
    }
}
