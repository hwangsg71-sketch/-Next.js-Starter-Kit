const { PrismaLibSql } = require("@prisma/adapter-libsql");
const { PrismaClient } = require("./src/generated/prisma/client");
const adapter = new PrismaLibSql({ url: "file:dev.db" });
const db = new PrismaClient({ adapter });
db.project.findMany({ select: { id: true, name: true } }).then(ps => { console.log(JSON.stringify(ps)); db.$disconnect(); }).catch(e => { console.error(e.message); db.$disconnect(); });
