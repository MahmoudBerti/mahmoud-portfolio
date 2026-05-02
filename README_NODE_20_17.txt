This version is compatible with Node.js 20.17.0.

Run:

rd /s /q node_modules
del package-lock.json
npm install
npm run dev

If node_modules and package-lock.json do not exist yet, just run:

npm install
npm run dev
