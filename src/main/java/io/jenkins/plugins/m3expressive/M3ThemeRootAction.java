package io.jenkins.plugins.m3expressive;

import hudson.Extension;
import hudson.Plugin;
import hudson.model.UnprotectedRootAction;
import jakarta.servlet.ServletException;
import java.io.IOException;
import java.net.URISyntaxException;
import jenkins.model.Jenkins;
import org.kohsuke.stapler.StaplerRequest2;
import org.kohsuke.stapler.StaplerResponse2;

@Extension
public class M3ThemeRootAction implements UnprotectedRootAction {

    @Override
    public String getIconFileName() {
        return null;
    }

    @Override
    public String getDisplayName() {
        return null;
    }

    @Override
    public String getUrlName() {
        return "theme-" + M3Descriptor.THEME_ID;
    }

    public void doDynamic(StaplerRequest2 req, StaplerResponse2 rsp)
            throws IOException, URISyntaxException, ServletException {
        Plugin plugin = Jenkins.get().getPlugin("m3-expressive-theme");
        if (plugin == null || !"/theme.css".equals(req.getRestOfPath())) {
            rsp.sendError(404);
            return;
        }
        plugin.doDynamic(req, rsp);
    }
}
