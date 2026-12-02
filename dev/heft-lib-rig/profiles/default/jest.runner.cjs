// eslint-disable-next-line @typescript-eslint/no-require-imports
const rawRunner = require("jest-circus/runner");
const circusRunner = rawRunner.default ?? rawRunner;

const normalizeTitle = (title) =>
  typeof title === "string" ? title.replace(/\s+/g, " ") : title;

const normalizeTestResult = (result) => {
  if (!result || !Array.isArray(result.testResults)) {
    return;
  }

  for (const assertion of result.testResults) {
    if (typeof assertion.title === "string") {
      assertion.title = normalizeTitle(assertion.title);
    }

    if (typeof assertion.fullName === "string") {
      assertion.fullName = normalizeTitle(assertion.fullName);
    }

    if (Array.isArray(assertion.ancestorTitles)) {
      assertion.ancestorTitles = assertion.ancestorTitles.map(normalizeTitle);
    }
  }
};

module.exports = async function customTestRunner(
  globalConfig,
  config,
  environment,
  runtime,
  testPath,
  sendMessageToJest,
) {
  const wrappedSendMessage =
    typeof sendMessageToJest === "function"
      ? // eslint-disable-next-line complexity
        (eventName, args) => {
          if (Array.isArray(args)) {
            for (const arg of args) {
              if (arg && typeof arg === "object") {
                if (typeof arg.title === "string") {
                  arg.title = normalizeTitle(arg.title);
                }

                if (typeof arg.fullName === "string") {
                  arg.fullName = normalizeTitle(arg.fullName);
                }

                if (Array.isArray(arg.ancestorTitles)) {
                  arg.ancestorTitles = arg.ancestorTitles.map(normalizeTitle);
                }

                normalizeTestResult(arg);
              }
            }
          }

          return sendMessageToJest(eventName, args);
        }
      : sendMessageToJest;

  const result = await circusRunner(
    globalConfig,
    config,
    environment,
    runtime,
    testPath,
    wrappedSendMessage,
  );

  normalizeTestResult(result);

  return result;
};
