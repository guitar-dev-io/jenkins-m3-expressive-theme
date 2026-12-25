package io.jenkins.plugins.m3expressive;

import edu.umd.cs.findbugs.annotations.NonNull;
import hudson.Extension;
import hudson.model.PageDecorator;
import jenkins.appearance.AppearanceCategory;
import jenkins.model.GlobalConfigurationCategory;
import net.sf.json.JSONObject;
import org.jenkinsci.Symbol;
import org.kohsuke.stapler.DataBoundSetter;
import org.kohsuke.stapler.StaplerRequest2;

/** Adds the page layouts to every page, whichever theme is selected, unless an administrator turns them off. */
// Places the setting directly below the theme picker, which uses Integer.MAX_VALUE.
@Extension(ordinal = Integer.MAX_VALUE - 1)
@Symbol("m3Layouts")
public class LayoutDecorator extends PageDecorator {

    private boolean enabled = true;

    public LayoutDecorator() {
        load();
    }

    @Override
    public boolean configure(StaplerRequest2 req, JSONObject formData) {
        req.bindJSON(this, formData);
        save();
        return true;
    }

    @NonNull
    @Override
    public GlobalConfigurationCategory getCategory() {
        return GlobalConfigurationCategory.get(AppearanceCategory.class);
    }

    public boolean isEnabled() {
        return enabled;
    }

    @DataBoundSetter
    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }
}
