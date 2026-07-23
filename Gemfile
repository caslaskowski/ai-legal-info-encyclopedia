source "https://rubygems.org"

# The github-pages gem pins Jekyll and all plugins to the exact versions
# GitHub Pages runs in production, so local previews match the live site.
gem "github-pages", group: :jekyll_plugins

# Windows and JRuby support
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end
gem "wdm", "~> 0.1", :platforms => [:mingw, :x64_mingw, :mswin]
