import { env } from "./env";
import { pick } from "lodash";

export const logger = {
    info: (message: string, context: any) => {
        if (env.DEBUG_MODE) {
            console.log(message, pick(context, ['error']));
        }
    },
};