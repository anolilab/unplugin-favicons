// eslint-disable-next-line import/no-commonjs
const { engines } = JSON.parse(require("node:fs").readFileSync("package.json", { encoding: "utf8" }));

// eslint-disable-next-line dot-notation
if (process.env["SKIP_CHECK"] !== undefined) {
    // eslint-disable-next-line unicorn/no-process-exit
    process.exit(0);
}

const current = process.versions.node.split(".").map(Number);

// Supports only the "^x.y.z" and ">=x.y.z" clauses used in engines.node.
const isSupported = engines.node.split("||").some((clause) => {
    const [, operator, ...minimum] = /(\^|>=)\s*(\d+)\.(\d+)\.(\d+)/.exec(clause).map((part, index) => (index > 1 ? Number(part) : part));
    const difference = current.map((part, index) => part - minimum[index]).find((value) => value !== 0) ?? 0;

    return difference >= 0 && (operator === ">=" || current[0] === minimum[0]);
});

if (!isSupported) {
    // eslint-disable-next-line no-console
    console.error(`[!] This project requires Node.js ${engines.node}, current version is ${process.version}`);

    // eslint-disable-next-line unicorn/no-process-exit
    process.exit(1);
}
