# Bicom SDK

## Overview

This repository contains two demo applications, `demo-vue` and `demo-react`, which demonstrate the use of the SDK provided in github npm package registry. Both applications are Vite-based, providing a fast and modern development experience.

## Documentation

Documentation for sdk can be found [here](./SDKDOCS.md)

## Project Structure

```
/
├── demo-vue/    # Vue.js demo application
└── demo-react/  # React demo application
```

## Prerequisites

Ensure you have the following installed on your system:

- Node.js (LTS version recommended)
- npm (comes bundled with Node.js)

## How to Run the Demo Applications

### 1. Clone the Repository

```bash
git clone git@github.com:bicomsystems/bicom-sdk.git
cd bicom-sdk
```

### 2. Navigate to the Desired Demo

You can choose either `demo-vue` or `demo-react`.

```bash
cd demo-vue
# or
cd demo-react
```

### 3. Modify .npmrc file

BicomSDK is published as npm package to github npm registry. To install BicomSDK we need to modify npmrc file with access token (classic) from github account that has access to BicomSDK repository. For tutorial on how to generate access token (clasic) follow this [link](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#creating-a-personal-access-token-classic).

### 4. Install Dependencies

Run the following command to install the dependencies:

```bash
npm install
```

### 5. Start the Development Server

To start the Vite development server, run:

```bash
npm run dev
```

This will start the application and provide a local development URL (e.g., `http://localhost:5173/`).

---

If you encounter any problems or have questions, please open an issue or reach out to the maintainers.
