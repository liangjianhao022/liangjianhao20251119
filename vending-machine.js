/**
 * 自动售货系统 - 面向对象编程实现
 * 作者：JavaScript面向对象编程示例
 */

/**
 * 商品类 - 定义商品的基本属性
 * 包含商品名称、价格和库存信息
 */
class Product {
    /**
     * 构造函数 - 初始化商品对象
     * @param {string} name - 商品名称
     * @param {number} price - 商品价格（元）
     * @param {number} stock - 商品库存数量
     */
    constructor(name, price, stock) {
        this.name = name;        // 商品名称
        this.price = price;      // 商品价格
        this.stock = stock;      // 商品库存
    }

    /**
     * 获取商品信息 - 返回商品的详细信息
     * @returns {string} 商品信息字符串
     */
    getInfo() {
        return `商品：${this.name}，价格：￥${this.price.toFixed(2)}，库存：${this.stock}件`;
    }

    /**
     * 检查库存是否充足
     * @param {number} quantity - 需要的数量
     * @returns {boolean} 库存是否充足
     */
    hasEnoughStock(quantity) {
        return this.stock >= quantity;
    }

    /**
     * 减少库存 - 销售商品时调用
     * @param {number} quantity - 减少的数量
     * @returns {boolean} 操作是否成功
     */
    reduceStock(quantity) {
        if (this.hasEnoughStock(quantity)) {
            this.stock -= quantity;
            return true;
        }
        return false;
    }

    /**
     * 增加库存 - 补货时调用
     * @param {number} quantity - 增加的数量
     */
    addStock(quantity) {
        this.stock += quantity;
    }
}

/**
 * 自动售货机类 - 管理商品集合和销售操作
 * 包含商品管理、显示、补货和销售功能
 */
class SellingMachine {
    /**
     * 构造函数 - 初始化售货机
     */
    constructor() {
        this.products = new Map();  // 使用Map存储商品集合，键为商品名称
        this.salesHistory = [];     // 销售历史记录
        this.totalRevenue = 0;      // 总收入
    }

    /**
     * 添加商品到售货机
     * @param {Product} product - 商品对象
     */
    addProduct(product) {
        this.products.set(product.name, product);
    }

    /**
     * 根据名称获取商品
     * @param {string} name - 商品名称
     * @returns {Product|null} 商品对象或null
     */
    getProduct(name) {
        return this.products.get(name) || null;
    }

    /**
     * 显示所有商品信息
     * @returns {string} 所有商品的详细信息
     */
    displayAllProducts() {
        if (this.products.size === 0) {
            return "售货机暂无商品！";
        }

        let result = "===== 售货机商品列表 =====\n";
        this.products.forEach((product, name) => {
            result += product.getInfo() + "\n";
        });
        result += "========================";
        return result;
    }

    /**
     * 补货功能 - 根据商品名称增加库存
     * @param {string} productName - 商品名称
     * @param {number} quantity - 补货数量
     * @returns {string} 补货结果信息
     */
    restock(productName, quantity) {
        const product = this.getProduct(productName);
        if (!product) {
            return `错误：商品"${productName}"不存在！`;
        }
        
        if (quantity <= 0) {
            return "错误：补货数量必须大于0！";
        }

        product.addStock(quantity);
        return `成功：商品"${productName}"补货${quantity}件，当前库存：${product.stock}件`;
    }

    /**
     * 销售功能 - 处理商品购买
     * @param {string} productName - 商品名称
     * @param {number} money - 用户投入的金额
     * @param {number} quantity - 购买数量（默认为1）
     * @returns {object} 销售结果对象
     */
    sell(productName, money, quantity = 1) {
        const result = {
            success: false,
            message: "",
            change: 0,
            product: null
        };

        // 检查商品是否存在
        const product = this.getProduct(productName);
        if (!product) {
            result.message = `错误：商品"${productName}"不存在！`;
            return result;
        }

        // 检查购买数量是否有效
        if (quantity <= 0) {
            result.message = "错误：购买数量必须大于0！";
            return result;
        }

        // 检查库存是否充足
        if (!product.hasEnoughStock(quantity)) {
            result.message = `错误：商品"${productName}"库存不足！当前库存：${product.stock}件`;
            return result;
        }

        // 计算总价
        const totalPrice = product.price * quantity;

        // 检查金额是否足够
        if (money < totalPrice) {
            result.message = `错误：金额不足！需要：￥${totalPrice.toFixed(2)}，您支付：￥${money.toFixed(2)}`;
            return result;
        }

        // 执行销售
        if (product.reduceStock(quantity)) {
            const change = money - totalPrice;
            this.totalRevenue += totalPrice;
            
            // 记录销售历史
            this.salesHistory.push({
                productName: productName,
                quantity: quantity,
                totalPrice: totalPrice,
                money: money,
                change: change,
                timestamp: new Date().toLocaleString()
            });

            result.success = true;
            result.message = `购买成功！商品：${productName}，数量：${quantity}件，总价：￥${totalPrice.toFixed(2)}`;
            result.change = change;
            result.product = product;

            if (change > 0) {
                result.message += `，找零：￥${change.toFixed(2)}`;
            }
        }

        return result;
    }

    /**
     * 获取销售统计信息
     * @returns {string} 统计信息
     */
    getSalesStats() {
        let stats = "===== 销售统计 =====\n";
        stats += `总收入：￥${this.totalRevenue.toFixed(2)}\n`;
        stats += `销售笔数：${this.salesHistory.length}\n`;
        
        if (this.salesHistory.length > 0) {
            stats += "\n最近销售记录：\n";
            const recentSales = this.salesHistory.slice(-3).reverse();
            recentSales.forEach((sale, index) => {
                stats += `${index + 1}. ${sale.timestamp} - ${sale.productName} x${sale.quantity} ￥${sale.totalPrice.toFixed(2)}\n`;
            });
        }
        stats += "==================";
        return stats;
    }

    /**
     * 获取库存总览
     * @returns {string} 库存信息
     */
    getInventoryOverview() {
        let overview = "===== 库存总览 =====\n";
        let totalItems = 0;
        let totalValue = 0;

        this.products.forEach((product) => {
            totalItems += product.stock;
            totalValue += product.price * product.stock;
            overview += `${product.name}：${product.stock}件（价值：￥${(product.price * product.stock).toFixed(2)}）\n`;
        });

        overview += `\n总商品数：${totalItems}件\n`;
        overview += `总价值：￥${totalValue.toFixed(2)}\n`;
        overview += "==================";
        return overview;
    }
}

// 使用示例和测试代码
function runDemo() {
    console.log("=== 自动售货系统演示 ===\n");

    // 创建售货机实例
    const machine = new SellingMachine();

    // 添加商品
    machine.addProduct(new Product("可口可乐", 3.5, 10));
    machine.addProduct(new Product("雪碧", 3.0, 8));
    machine.addProduct(new Product("矿泉水", 2.0, 15));
    machine.addProduct(new Product("薯片", 5.5, 6));

    // 显示所有商品
    console.log(machine.displayAllProducts());
    console.log("\n");

    // 测试购买
    console.log("=== 测试购买功能 ===");
    let result1 = machine.sell("可口可乐", 5.0);
    console.log(result1.message);

    let result2 = machine.sell("薯片", 10.0, 2);
    console.log(result2.message);

    let result3 = machine.sell("矿泉水", 1.5); // 金额不足
    console.log(result3.message);

    let result4 = machine.sell("雪碧", 3.0, 10); // 库存不足
    console.log(result4.message);

    console.log("\n");

    // 测试补货
    console.log("=== 测试补货功能 ===");
    console.log(machine.restock("可口可乐", 5));
    console.log(machine.restock("雪碧", 3));
    console.log(machine.restock("不存在的商品", 2)); // 商品不存在
    console.log("\n");

    // 显示更新后的商品信息
    console.log("=== 更新后的商品列表 ===");
    console.log(machine.displayAllProducts());
    console.log("\n");

    // 显示统计信息
    console.log(machine.getSalesStats());
    console.log("\n");

    // 显示库存总览
    console.log(machine.getInventoryOverview());
}

// 如果在Node.js环境中运行，执行演示
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Product, SellingMachine };
} else {
    // 浏览器环境中，将类添加到全局对象
    window.Product = Product;
    window.SellingMachine = SellingMachine;
}