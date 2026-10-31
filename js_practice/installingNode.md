The recommended way to install Node.js on WSL (Windows Subsystem for Linux) is via **NVM (Node Version Manager)**. This avoids permission conflicts with `sudo` and makes switching Node versions simple.

Open your WSL terminal (e.g., Ubuntu) and follow these steps:

---

**1. Update Package Lists & Install Prerequisites**

Ensure your Linux packages and curl are up to date:

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl

```

---

**2. Install NVM (Node Version Manager)**

Download and run the NVM installation script:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash

```

Close and reopen your WSL terminal, or run:

```bash
source ~/.bashrc

```

Verify that NVM is installed:

```bash
command -v nvm

```

*(It should print `nvm` if successful.)*

---

**3. Install Node.js**

* To install the **latest LTS (Long Term Support)** version (recommended):
```bash
nvm install --lts

```


* Alternatively, to install the absolute latest current release:
```bash
nvm install node

```



Set your installed version as the default:

```bash
nvm use --lts

```

---

**4. Verify Installation**

Check the installed versions of Node and npm:

```bash
node -v
npm -v

```

---

**5. (Recommended) Essential Build Tools & Git**

Many Node packages with native C++ bindings require basic build utilities:

```bash
sudo apt install -y build-essential git

```

---

**Development Tip:**

* **Keep project files in WSL:** Store your projects inside the Linux filesystem (e.g., `~/projects/` or `/home/<user>/projects/`) rather than the mounted Windows drive (`/mnt/c/...`). Accessing files across the Windows boundary causes significant I/O slowdowns.
* **VS Code Integration:** If you use VS Code, install the **WSL** extension. You can then open any project directory directly in VS Code from your WSL terminal by navigating to the project folder and typing:
```bash
code .

```