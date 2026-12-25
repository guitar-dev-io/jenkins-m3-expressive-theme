package io.jenkins.plugins.m3expressive;

import edu.umd.cs.findbugs.annotations.NonNull;
import io.jenkins.plugins.thememanager.ThemeManagerFactoryDescriptor;

public abstract class M3Descriptor extends ThemeManagerFactoryDescriptor {

    static final String THEME_ID = "m3-expressive";

    private final String key;
    private final String displayName;
    private final String icon;

    protected M3Descriptor(String key, String displayName, String icon) {
        this.key = key;
        this.displayName = displayName;
        this.icon = icon;
    }

    @NonNull
    @Override
    public String getDisplayName() {
        return displayName;
    }

    @Override
    public String getIconClassName() {
        return "symbol-" + icon + " plugin-ionicons-api";
    }

    @NonNull
    @Override
    public String getThemeId() {
        return THEME_ID;
    }

    @Override
    public String getThemeKey() {
        return key;
    }

    @Override
    public boolean isNamespaced() {
        return true;
    }
}
