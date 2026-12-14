import { getProducts } from "./services/apiService.js";
import { handleError } from "./utils/errorHandler.js";
async function testApi() {
    try {
        const products = await getProducts(3);
        console.log("Live API Data:", products);
    }
    catch (error) {
        handleError(error);
    }
}
testApi();
//# sourceMappingURL=index.js.map