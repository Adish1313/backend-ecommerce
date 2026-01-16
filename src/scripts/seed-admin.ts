import { Sequelize } from "sequelize-typescript";
import { EcommerceUser } from "../common/entities/ecommerce-user.entity";
import { Product } from "../common/entities/product.entity";
import { ProductImage } from "../common/entities/product-image.entity";
import { Inventory } from "../common/entities/inventory.entity";
import { Cart } from "../common/entities/cart.entity";
import { CartItem } from "../common/entities/cart-item.entity";
import { Order } from "../common/entities/order.entity";
import { OrderItem } from "../common/entities/order-item.entity";
import * as dotenv from "dotenv";
import { UserRole } from "../constants/ecommerce.constants";

dotenv.config();

async function seedAdmin() {
  const sequelize = new Sequelize({
    dialect: "mysql",
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORT),
    username: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    models: [
      EcommerceUser,
      Product,
      ProductImage,
      Inventory,
      Cart,
      CartItem,
      Order,
      OrderItem,
    ],
    logging: false,
  });

  try {
    await sequelize.authenticate();
    console.log("Database connection established.");

    const adminEmail = "admin@ecommerce.com";
    const existingAdmin = await EcommerceUser.findOne({
      where: { email: adminEmail },
    });

    if (existingAdmin) {
      console.log("Admin user already exists.");
      return;
    }

    await EcommerceUser.create({
      name: "System Admin",
      email: adminEmail,
      password: "admin123", // Will be hashed by entity hook
      role: UserRole.ADMIN,
      isActive: true,
    });

    console.log("Admin user created successfully.");
    console.log("Email: admin@ecommerce.com");
    console.log("Password: admin123");
  } catch (error) {
    console.error("Error seeding admin user:", error);
  } finally {
    await sequelize.close();
  }
}

seedAdmin();
