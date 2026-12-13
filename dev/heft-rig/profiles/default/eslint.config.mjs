import config from "@positron/eslint-config";
import docs from "@positron/eslint-config/docs";
import jest from "@positron/eslint-config/jest";

export default [...config, ...docs, ...jest];
