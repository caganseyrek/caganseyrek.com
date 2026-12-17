---
title: CSS Kiti
description: Form, tablo, buton, kutu ve tipografi stillerini bir araya getiren kapsamlı bir CSS kiti
type: Arayüz Bileşeni
stack:
  - CSS
lastUpdatedAt: 2026-17-12
---

```css {header:{title:"kit.css"},expandable:true,initialWrapped:true}
@import url("https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=PT+Serif:ital,wght@0,400;0,700;1,400;1,700&display=swap");

:root {
  /* Typography */
  --font-sans: "Inter";
  --font-serif: "PT Serif";
  --font-mono: "JetBrains Mono";

  --h1-size: 2rem;
  --h1-height: 2.4rem;
  --h1-spacing: 1rem;

  --h2-size: 1.8rem;
  --h2-height: 2rem;
  --h2-spacing: 1rem;

  --h3-size: 1.6rem;
  --h3-height: 1.8rem;
  --h3-spacing: 1rem;

  --h4-size: 1.4rem;
  --h4-height: 1.6rem;
  --h4-spacing: 1rem;

  --h5-size: 1.2rem;
  --h5-height: 1.4rem;
  --h5-spacing: 1rem;

  --typography-container-spacing: 6px;
  --typography-container-padding: 6px 8px;
  --typography-container-margin: 3px 0px;
  --typography-container-border-radius: 6px;

  --typography-paragraph-margin: 12px 0px;
  --typography-codeblock-padding: 12px;

  /* Table */
  --table-header-padding: 6px 8px;
  --table-footer-padding: 6px 8px;
  --table-cell-padding: 6px 8px;
  --table-border-radius: 6px;

  /* Form */
  --form-spacing: 8px;
  --form-input-spacing: 8px;
  --form-input-padding: 6px 8px;
  --form-input-border-radius: 6px;

  /* Button */
  --button-spacing: 6px;
  --button-padding: 6px 8px;
  --button-margin: 0px;
  --button-border-radius: 6px;

  /* Container */
  --container-spacing: 6px;
  --container-padding: 6px 8px;
  --container-margin: 3px 0px;
  --container-border-radius: 6px;
}
:root body.light {
  color-scheme: light;

  --color-text: #1c1c1c;
  --color-background: #f8f8f8;

  --color-gray-1: #f6f6f6;
  --color-gray-2: #f1f1f1;
  --color-gray-3: #ececec;
  --color-gray-4: #e6e6e6;
  --color-gray-5: #e0e0e0;
  --color-gray-6: #d9d9d9;
  --color-gray-7: #d1d1d1;
  --color-gray-8: #c7c7c7;
  --color-gray-9: #bdbdbd;
  --color-gray-10: #aeaeae;
  --color-gray-11: #a0a0a0;
  --color-gray-12: #909090;
  --color-gray-13: #808080;
  --color-gray-14: #6f6f6f;
  --color-gray-15: #5e5e5e;
  --color-gray-16: #4d4d4d;
  --color-gray-17: #3d3d3d;

  /* Typography */
  --list-marker: var(--color-text);
  --paragraph-text: var(--color-text);
  --link-text: #1565c0;
  --link-outline: #bbdefb;

  --highlight-text: var(--color-text);
  --highlight-background: #ffd54f;

  --blockquote-text: var(--color-text);
  --blockquote-citation: var(--color-gray-14);
  --blockquote-background: var(--color-gray-3);
  --blockquote-border: var(--color-gray-7);

  --inline-code-background: var(--color-gray-5);

  --codeblock-text: var(--color-text);
  --codeblock-background: var(--color-gray-4);
  --codeblock-border: var(--color-gray-7);

  /* Table */
  --table-border: var(--color-gray-7);
  --table-cell-text: var(--color-text);
  --table-header-background: var(--color-gray-5);
  --table-striped-background: var(--color-gray-3);

  /* Form */
  --color-input-text: var(--color-text);
  --color-input-background: var(--color-gray-3);
  --color-input-border: var(--color-gray-7);
  --color-input-placeholder: var(--color-gray-11);
  --color-input-outline: var(--color-gray-2);

  --color-input-success-text: #1b5e20;
  --color-input-success-background: #e8f5e9;
  --color-input-success-border: #2e7d32;
  --color-input-success-outline: #c8e6c9;
  --color-input-success-placeholder: #66bb6a;
  --color-input-success-message: #1b5e20;

  --color-input-error-text: #8e0e0e;
  --color-input-error-background: #ffebee;
  --color-input-error-border: #b71c1c;
  --color-input-error-outline: #ffcdd2;
  --color-input-error-placeholder: #e57373;
  --color-input-error-message: #b71c1c;

  --color-checkbox-unchecked-border: var(--color-gray-7);
  --color-checkbox-unchecked-background: var(--color-gray-3);
  --color-checkbox-unchecked-outline: var(--color-gray-2);

  --color-checkbox-checked-border: #1565c0;
  --color-checkbox-checked-background: #90caf9;
  --color-checkbox-checked-outline: #bbdefb;

  --color-checkbox-checkmark-background: #1565c0;

  --color-fieldset-border: var(--color-gray-7);

  /* Button */
  --button-text: var(--color-text);
  --button-background: var(--color-gray-5);
  --button-border: var(--color-gray-7);

  --button-focus-outline: var(--color-gray-3);
  --button-hover-background: var(--color-gray-6);
  --button-hover-border: var(--color-gray-8);

  --button-active-outline: var(--color-gray-4);
  --button-active-background: var(--color-gray-7);
  --button-active-border: var(--color-gray-9);

  /* Container */
  --container-base-text: var(--color-text);
  --container-base-background: var(--color-gray-6);
  --container-base-border: var(--color-gray-9);

  --container-success-text: #103d12;
  --container-success-background: #81c784;
  --container-success-border: #43a047;

  --container-danger-text: #5c0909;
  --container-danger-background: #ef9a9a;
  --container-danger-border: #b71c1c;

  --container-warning-text: #805100;
  --container-warning-background: #ffeb99;
  --container-warning-border: #e69500;

  --container-info-text: #072b67;
  --container-info-background: #64b5f6;
  --container-info-border: #1565c0;
}
:root body.dark {
  color-scheme: dark;

  --color-text: #f8f8f8;
  --color-background: #1c1c1c;

  --color-gray-1: #e3e3e3;
  --color-gray-2: #d9d9d9;
  --color-gray-3: #cfcfcf;
  --color-gray-4: #c6c6c6;
  --color-gray-5: #bdbdbd;
  --color-gray-6: #b2b2b2;
  --color-gray-7: #a7a7a7;
  --color-gray-8: #9b9b9b;
  --color-gray-9: #8f8f8f;
  --color-gray-10: #7f7f7f;
  --color-gray-11: #707070;
  --color-gray-12: #626262;
  --color-gray-13: #545454;
  --color-gray-14: #474747;
  --color-gray-15: #3a3a3a;
  --color-gray-16: #2e2e2e;
  --color-gray-17: #222222;

  /* Typography */
  --list-marker: var(--color-text);
  --paragraph-text: var(--color-gray-2);
  --link-text: #90caf9;
  --link-outline: #0d47a1;

  --highlight-text: var(--color-background);
  --highlight-background: #e6b93f;

  --blockquote-text: var(--color-gray-1);
  --blockquote-citation: var(--color-gray-3);
  --blockquote-background: var(--color-gray-15);
  --blockquote-border: var(--color-gray-13);

  --inline-code-background: var(--color-gray-15);

  --codeblock-text: var(--color-gray-2);
  --codeblock-background: var(--color-gray-16);
  --codeblock-border: var(--color-gray-14);

  /* Table */
  --table-border: var(--color-gray-14);
  --table-cell-text: var(--color-text);
  --table-header-background: var(--color-gray-16);
  --table-striped-background: var(--color-gray-17);

  /* Form */
  --color-input-text: var(--color-text);
  --color-input-background: var(--color-gray-15);
  --color-input-border: var(--color-gray-13);
  --color-input-placeholder: var(--color-gray-11);
  --color-input-outline: var(--color-gray-16);

  --color-input-success-text: #81c784;
  --color-input-success-background: #04180666;
  --color-input-success-border: #1b5e20;
  --color-input-success-outline: #07240a;
  --color-input-success-placeholder: #4d8052;
  --color-input-success-message: #66bb6a;

  --color-input-error-text: #e57373;
  --color-input-error-background: #24030366;
  --color-input-error-border: #5c0909;
  --color-input-error-outline: #360505;
  --color-input-error-placeholder: #a85e5e;
  --color-input-error-message: #d77b7b;

  --color-checkbox-unchecked-border: var(--color-gray-13);
  --color-checkbox-unchecked-background: var(--color-gray-15);
  --color-checkbox-unchecked-outline: var(--color-gray-16);

  --color-checkbox-checked-border: #1e88e5;
  --color-checkbox-checked-background: #bbdefb;
  --color-checkbox-checked-outline: #072b67;

  --color-checkbox-checkmark-background: #1e88e5;

  --color-fieldset-border: var(--color-gray-14);

  /* Button */
  --button-text: var(--color-text);
  --button-background: var(--color-gray-15);
  --button-border: var(--color-gray-14);

  --button-focus-outline: var(--color-gray-16);
  --button-hover-background: var(--color-gray-14);
  --button-hover-border: var(--color-gray-13);

  --button-active-outline: var(--color-gray-16);
  --button-active-background: var(--color-gray-12);
  --button-active-border: var(--color-gray-13);

  /* Container */
  --container-base-text: var(--color-gray-1);
  --container-base-background: var(--color-gray-15);
  --container-base-border: var(--color-gray-13);

  --container-success-text: #e8f5e9;
  --container-success-background: #103d12;
  --container-success-border: #1b5e20;

  --container-danger-text: #ffebee;
  --container-danger-background: #5c0909;
  --container-danger-border: #8e0e0e;

  --container-warning-text: #fff9e1;
  --container-warning-background: #805100;
  --container-warning-border: #b37400;

  --container-info-text: #e3f2fd;
  --container-info-background: #072b67;
  --container-info-border: #0d47a1;
}

/* Globals */
* {
  margin: 0;
  padding: 0;
  font-family: var(--font-sans);
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
}
body {
  width: 100%;
  height: 100dvh;
  background-color: var(--color-background);
  color: var(--color-text);
  font-size: 0.95rem;
  font-family: var(--font-sans);
}
hr {
  border: 0;
  border-top: solid 1px var(--table-border);
  border-radius: 10px;
}
hr.vertical {
  border: 0;
  border-left: solid 1px var(--table-border);
  border-radius: 10px;
  height: 100%;
}
.sr-only,
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
  clip-path: inset(50%);
}
.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Typography */
h1 {
  font-size: var(--h1-size);
  line-height: var(--h1-height);
  margin-top: var(--h1-spacing);
  margin-bottom: var(--h1-spacing);
}
h2 {
  font-size: var(--h2-size);
  line-height: var(--h2-height);
  margin-top: var(--h2-spacing);
  margin-bottom: var(--h2-spacing);
}
h3 {
  font-size: var(--h3-size);
  line-height: var(--h3-height);
  margin-top: var(--h3-spacing);
  margin-bottom: var(--h3-spacing);
}
h4 {
  font-size: var(--h4-size);
  line-height: var(--h4-height);
  margin-top: var(--h4-spacing);
  margin-bottom: var(--h4-spacing);
}
h5 {
  font-size: var(--h5-size);
  line-height: var(--h5-height);
  margin-top: var(--h5-spacing);
  margin-bottom: var(--h5-spacing);
}
i {
  font-family: var(--font-serif);
}
sub,
sup,
small {
  font-size: 0.75rem;
}
mark {
  color: var(--highlight-text);
  background-color: var(--highlight-background);
  padding: 1px 3px;
  box-sizing: border-box;
  border-radius: 3px;
}
a {
  color: var(--link-text);
}
a:focus {
  outline-offset: 0;
  outline: solid 3.5px var(--link-outline);
  border-radius: 2px;
}
blockquote {
  margin: var(--typography-container-margin);
  padding: var(--typography-container-padding);
  box-sizing: border-box;
  border: solid 1px var(--blockquote-border);
  border-left-width: 7px;
  background-color: var(--blockquote-background);
  color: var(--blockquote-text);
  border-radius: var(--typography-container-border-radius);
}
blockquote cite {
  display: block;
  margin-top: var(--typography-container-spacing);
  color: var(--blockquote-citation);
}
blockquote p {
  margin: 0;
}
code,
kbd,
samp {
  padding: 1px 2px;
  box-sizing: border-box;
  border-radius: 3px;
  letter-spacing: -0.05rem;
  color: var(--codeblock-text);
  background-color: var(--inline-code-background);
  font-family: var(--font-mono);
  font-size: 0.9rem;
}
pre {
  margin: var(--typography-container-margin);
  padding: var(--typography-codeblock-padding);
  box-sizing: border-box;
  border: solid 1px var(--codeblock-border);
  background-color: var(--codeblock-background);
  color: var(--codeblock-text);
  border-radius: var(--typography-container-border-radius);
  letter-spacing: -0.05rem;
}
pre code {
  background-color: transparent;
  color: inherit;
}
ul,
ol {
  padding-left: 27px;
  box-sizing: border-box;
}
ul li ul,
ol li ol,
ul li ol,
ol li ul {
  padding-left: 22px;
  margin-bottom: 5px;
  box-sizing: border-box;
}
ul li::marker,
ol li::marker {
  color: var(--list-marker);
}
ul li,
ol li {
  color: var(--paragraph-text);
}
p {
  color: var(--paragraph-text);
  margin: var(--typography-paragraph-margin);
}

/* Table */
table {
  width: 100%;
  border: solid 1px var(--table-border);
  border-radius: var(--table-border-radius);
  border-collapse: separate;
  border-spacing: 0;
}
table.striped tbody tr:nth-child(even) {
  background-color: var(--table-striped-background);
}
table thead tr th,
table tfoot tr th {
  text-align: left;
  background-color: var(--table-header-background);
}
table thead tr th {
  padding: var(--table-header-padding);
  box-sizing: border-box;
  border-bottom: solid 1px var(--table-border);
}
table:has(thead) thead th:first-child,
table:not(:has(thead)) tbody tr:first-child td:first-child {
  border-top-left-radius: calc(var(--table-border-radius) - 1px);
}
table:has(thead) thead th:last-child,
table:not(:has(thead)) tbody tr:first-child td:last-child {
  border-top-right-radius: calc(var(--table-border-radius) - 1px);
}
table:has(tfoot) tfoot th:first-child,
table:not(:has(tfoot)) tbody tr:last-child td:first-child {
  border-bottom-left-radius: calc(var(--table-border-radius) - 1px);
}
table:has(tfoot) tfoot th:last-child,
table:not(:has(tfoot)) tbody tr:last-child td:last-child {
  border-bottom-right-radius: calc(var(--table-border-radius) - 1px);
}
table tbody tr td {
  padding: var(--table-cell-padding);
  box-sizing: border-box;
}
table tfoot tr th {
  padding: var(--table-footer-padding);
  box-sizing: border-box;
}
table tfoot tr th {
  border-top: solid 1px var(--table-border);
}
table th:not(:last-child),
table td:not(:last-child) {
  border-right: solid 1px var(--table-border);
}
table tr:not(:last-child) td {
  border-bottom: solid 1px var(--table-border);
}
table td {
  color: var(--table-cell-text);
}

/* Form */
form {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: start;
  gap: var(--form-spacing);
}
input:not([type="submit"], [type="reset"]),
select,
textarea {
  width: 100%;
  height: 2.25rem;
  padding: var(--form-input-padding);
  margin: 3.5px 0;
  box-sizing: border-box;
  color: var(--color-input-text);
  border: solid 1px var(--color-input-border);
  background-color: var(--color-input-background);
  border-radius: var(--form-input-border-radius);
  font-size: 1rem;
}
input:not([type="radio"], [type="checkbox"], [type="submit"], [type="reset"]):focus,
select:focus,
textarea:focus {
  outline-offset: 0;
  outline: solid 3.5px var(--color-input-outline);
}
form label {
  text-wrap: nowrap;
  font-weight: 500;
  font-size: 1rem;
  display: inline-flex;
  align-items: center;
  justify-items: start;
  gap: var(--form-spacing);
}
input:not([type="radio"], [type="checkbox"], [type="submit"], [type="reset"]):not(.error):not(
    .success
  )::placeholder,
select:not(.error):not(.success)::placeholder,
textarea:not(.error):not(.success)::placeholder {
  color: var(--color-input-placeholder);
}
input.success {
  border: solid 1px var(--color-input-success-border);
  background-color: var(--color-input-success-background);
  color: var(--color-input-success-text);
}
input.success::placeholder {
  color: var(--color-input-success-placeholder);
}
input.success:focus {
  outline-offset: 0;
  outline: solid 3.5px var(--color-input-success-outline);
}
span.success-message {
  color: var(--color-input-success-message);
}
input.error {
  border: solid 1px var(--color-input-error-border);
  background-color: var(--color-input-error-background);
  color: var(--color-input-error-text);
}
input.error::placeholder {
  color: var(--color-input-error-placeholder);
}
input.error:focus {
  outline-offset: 0;
  outline: solid 3.5px var(--color-input-error-outline);
}
span.error-message {
  color: var(--color-input-error-message);
}
input[type="checkbox"],
input[type="radio"] {
  appearance: none;
  background-color: var(--color-checkbox-unchecked-background);
  border: solid 1px var(--color-checkbox-unchecked-border);
  margin: 0;
  font: inherit;
  width: 1.15em;
  height: 1.15em;
  border-radius: var(--form-input-border-radius);
  display: grid;
  place-content: center;
}
input[type="checkbox"]::before,
input[type="radio"]::before {
  content: "";
  width: 0.75em;
  height: 0.75em;
  transform: scale(0);
  transform-origin: center center;
  box-shadow: inset 1em 1em var(--color-checkbox-checkmark-background);
  background-color: var(--color-checkbox-checkmark-background);
  border-radius: 3.5px;
}
input[type="checkbox"]:active,
input[type="radio"]:active,
input[type="checkbox"]:focus,
input[type="radio"]:focus {
  outline-offset: 0;
  outline: solid 3.5px var(--color-checkbox-unchecked-outline);
}
input[type="checkbox"]:checked,
input[type="radio"]:checked {
  border: solid 1px var(--color-checkbox-checked-border) !important;
  background-color: var(--color-checkbox-checked-background) !important;
}
input[type="checkbox"]:checked:active,
input[type="radio"]:checked:active,
input[type="checkbox"]:checked:focus,
input[type="radio"]:checked:focus {
  outline-offset: 0;
  outline: solid 3.5px var(--color-checkbox-checked-outline);
}
input[type="checkbox"]:checked::before,
input[type="radio"]:checked::before {
  transform: scale(1);
}
input[type="radio"],
input[type="radio"]::before {
  border-radius: 50% !important;
}
textarea {
  min-height: 6rem;
}
fieldset {
  width: 100%;
  margin: 0;
  padding: var(--form-spacing);
  box-sizing: border-box;
  border: solid 1px var(--color-fieldset-border);
  border-radius: var(--form-input-border-radius);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--form-spacing);
}
fieldset legend {
  padding: 5px 10px;
}

/* Button */
button,
input[type="button"],
input[type="submit"],
input[type="reset"],
a.as-button {
  height: 2.25rem;
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  justify-content: start;
  gap: var(--button-spacing);
  padding: var(--button-padding);
  box-sizing: border-box;
  margin: var(--button-margin);
  font-size: 0.95rem;
  border-radius: var(--button-border-radius);
  border: solid 1px var(--button-border);
  background-color: var(--button-background);
  color: var(--button-text);
  cursor: pointer;
}
button:hover,
input[type="button"]:hover,
input[type="reset"]:hover,
input[type="submit"]:hover,
a.as-button:hover {
  border: solid 1px var(--button-hover-border);
  background-color: var(--button-hover-background);
}
button:focus,
input[type="button"]:focus,
input[type="reset"]:focus,
input[type="submit"]:focus,
a.as-button:focus {
  outline-offset: 0;
  outline: solid 3.5px var(--button-focus-outline);
}
button:active,
input[type="button"]:active,
input[type="reset"]:active,
input[type="submit"]:active,
a.as-button:active {
  outline-offset: 0;
  outline: solid 3.5px var(--button-active-outline);
  border: solid 1px var(--button-active-border);
  background-color: var(--button-active-background);
}
button:disabled,
input[type="button"]:disabled,
input[type="submit"]:disabled,
input[type="reset"]:disabled {
  opacity: 50%;
  pointer-events: none;
}
button.icon,
input[type="button"].icon,
input[type="reset"].icon,
input[type="submit"].icon {
  width: 2.25rem;
  height: 2.25rem;
  overflow: hidden;
}

/* Container */
.container {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: start;
  justify-content: start;
  gap: var(--container-spacing);
  padding: var(--container-padding);
  box-sizing: border-box;
  margin: var(--container-margin);
  border-radius: var(--container-border-radius);
  color: var(--container-base-text);
  background-color: var(--container-base-background);
  border: solid 1px var(--container-base-border);
  border-left: solid 4px var(--container-base-border);
}
.container.success {
  color: var(--container-success-text);
  background-color: var(--container-success-background);
  border: solid 1px var(--container-success-border);
  border-left: solid 4px var(--container-success-border);
}
.container.danger {
  color: var(--container-danger-text);
  background-color: var(--container-danger-background);
  border: solid 1px var(--container-danger-border);
  border-left: solid 4px var(--container-danger-border);
}
.container.warning {
  color: var(--container-warning-text);
  background-color: var(--container-warning-background);
  border: solid 1px var(--container-warning-border);
  border-left: solid 4px var(--container-warning-border);
}
.container.info {
  color: var(--container-info-text);
  background-color: var(--container-info-background);
  border: solid 1px var(--container-info-border);
  border-left: solid 4px var(--container-info-border);
}
```

## Genel Bakış

Bu CSS kiti, projelerinizde tutarlı bir tasarım dili oluşturmanızı ve temel HTML elementlerini kolayca stillendirmenizi sağlar. Kitin yapısının değişkenler üzerine kurulu olmasından dolayı istenildiği şekilde özelleştirilmesi mümkündür. Ayrıca kolayca kullanılabilen açık ve koyu tema desteği sunar.

Herhangi bir CSS framework'üne bağımlı olmayan bu kit; tipografi, tablolar, formlar, butonlar ve kutu (container) elementleri gibi sık kullanılan alanları kapsar.

### Yazı Tipleri

Kit, varsayılan olarak sans-serif yazı tipi için `Inter`, serif yazı tipi için `PT Serif` ve monospace yazı tipi için `JetBrains Mono` kullanır. Bu yazı tipleri Google Fonts üzerinden import edilir.

Farklı yazı tipleri kullanmak isterseniz, kitin en üstünde bulunan import satırını ve ilgili CSS değişkenlerini değiştirerek yazı tiplerini kolayca özelleştirebilirsiniz:

```css {highlightLines:[{start:0,end:0},{start:4,end:6}],expandable:false,initialWrapped:true}
@import url("https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=PT+Serif:ital,wght@0,400;0,700;1,400;1,700&display=swap");

:root {
  /* Typography */
  --font-sans: "Inter";
  --font-serif: "PT Serif";
  --font-mono: "JetBrains Mono";

  /* Kodun devamı... */
}
```

### Açık ve Koyu Tema

Her tema, elementlerde kullanılan renk değişkenlerini kendi sınıfının altında tanımlamaktadır. Böylece elementlerin stillerini tekrar yazmaya gerek kalmadan yalnızca ilgili değişkenlerin değerleri değiştirilerek temalar arasında geçiş yapılabilir.

Tema geçişi için, body elementine eklenen `dark` ve `light` sınıfları kullanılır. Sadece bu sınıfın değiştirilmesi, temalar arası geçiş için yeterlidir.

Buna ek olarak her iki tema da `color-scheme` özelliğini kullanır. Bu özellik, tarayıcının form kontrolleri gibi bazı arayüz elementlerini ilgili temaya uygun şekilde (koyu veya açık olarak) görüntülemesine yardımcı olur.

```css {highlightLines:[{start:1,end:1},{start:5,end:5}],expandable:false,initialWrapped:true}
:root body.light {
  color-scheme: light;
  /* Açık Temada Kullanılan Renkler */
}
:root body.dark {
  color-scheme: dark;
  /* Koyu Temada Kullanılan Renkler */
}
```

### Ana Renk Paleti

Her iki temada da 17 adet gri tonundan oluşan temel bir renk paleti bulunur. Bu tonlar metinlerden arka planlara, kenarlıklardan form elementlerine kadar farklı alanlarda kullanılmaktadır.

Açık temanın gri tonları beyaza yakın açık renklerden başlayarak koyu griye kadar uzanır. Koyu temada ise palet biraz daha koyu gri tonlarından başlar ve çok daha koyu, siyaha yakın tonlara kadar ilerler.

Bunların yanında tipografi, tablolar, formlar, butonlar ve kutu elementleri için ayrı renk değişkenleri de bulunmaktadır. Bu renkler; metin, arka plan, kenarlık, hover, focus ve active gibi farklı durumları kapsamaktadır.
