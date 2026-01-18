# benodigde vscode extentions (of welke editor dan ook)

- Required Extensions:
  - ESLint
  - stylelint
  - angular schematics
  - Angular Language Service

- Aanbevolen Extensions:
  - gitlens
  - pretty typescript errors
  - vim + vim cheatsheet

# How to turn on autofix lint errors on save:
  - Open settings (Ctrl + ,)
  - Search for "code actions on save"
  - Add the following JSON snippet to the settings:
    ```json
    "editor.codeActionsOnSave": {
        "source.fixAll.eslint": true,
        "source.fixAll.stylelint": true
    }
    ```

# Om te beginnen met programmeren doe je npm ci en daarna npm start