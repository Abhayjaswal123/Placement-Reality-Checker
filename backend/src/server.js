import app from "./app.js";

import connectDB from "./config/db.js";

import config from "./config/config.js";

import { unlistDefaultCompanies } from "./utils/seedCompanies.util.js";



const startServer = async () => {

  await connectDB();



  const unlisted = await unlistDefaultCompanies();

  if (unlisted > 0) {

    console.log(`Unlisted ${unlisted} default seed companies from public list.`);

  }



  if (!config.adminEmail || !config.adminPassword) {

    console.warn(

      "WARNING: ADMIN_EMAIL or ADMIN_PASSWORD is missing in .env — admin login disabled."

    );

  }



  const server = app.listen(config.port, () => {

    console.log(`Server running on port ${config.port}`);

    if (config.adminEmail) {

      console.log(`Admin login enabled for: ${config.adminEmail}`);

    }

  });



  server.on("error", (err) => {

    if (err.code === "EADDRINUSE") {

      console.error(

        `Port ${config.port} is already in use. Stop the other process (or close the other terminal) and run npm run dev again.`

      );

      process.exit(1);

    }

    throw err;

  });

};



startServer();

