-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "categories" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "products" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "category_id" TEXT NOT NULL,
    "is_fitness" BOOLEAN NOT NULL DEFAULT false,
    "on_demand_only" BOOLEAN NOT NULL DEFAULT false,
    "sizes" JSONB,
    "prices" JSONB,
    "price_text" TEXT,
    "image" TEXT,
    "options_label" TEXT,
    "options" JSONB,
    "minimum_quantity" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "landing_texts" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "tagline" TEXT NOT NULL,
    "title_part_1" TEXT NOT NULL,
    "title_artesanal" TEXT NOT NULL,
    "title_part_2" TEXT NOT NULL,
    "title_saludable" TEXT NOT NULL,
    "title_part_3" TEXT NOT NULL,
    "hero_subtitle" TEXT NOT NULL,
    "hero_welcome_title" TEXT NOT NULL,
    "hero_welcome_quote" TEXT NOT NULL,
    "footer_about_text" TEXT NOT NULL,
    "footer_address" TEXT NOT NULL,
    "footer_delivery_notice" TEXT NOT NULL,
    "footer_values_title" TEXT NOT NULL,
    "footer_value_1" TEXT NOT NULL,
    "footer_value_2" TEXT NOT NULL,
    "footer_value_3" TEXT NOT NULL,
    "footer_value_4" TEXT NOT NULL,
    "footer_value_5" TEXT NOT NULL,
    "footer_arlene_channels" TEXT NOT NULL,
    "footer_channels_subtitle" TEXT NOT NULL,
    "footer_dream_text" TEXT NOT NULL,
    "story_title" TEXT NOT NULL,
    "story_subtitle" TEXT NOT NULL,
    "story_paragraph_1" TEXT NOT NULL,
    "story_paragraph_2" TEXT NOT NULL,
    "story_paragraph_3" TEXT NOT NULL,
    "story_paragraph_4" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "landing_texts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "business_settings" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "brand_name" TEXT NOT NULL DEFAULT 'Dulce Limon',
    "whatsapp_number" TEXT NOT NULL,
    "instagram_url" TEXT,
    "instagram_user" TEXT,
    "address" TEXT,
    "delivery_notice" TEXT,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "business_settings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admin_users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "name" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "admin_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "orders" (
    "id" TEXT NOT NULL,
    "customer_name" TEXT NOT NULL,
    "delivery_method" TEXT NOT NULL,
    "delivery_address" TEXT,
    "delivery_date" TEXT NOT NULL,
    "delivery_time" TEXT NOT NULL,
    "order_notes" TEXT,
    "total_cost" INTEGER NOT NULL,
    "payload" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "orders_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "products_category_id_idx" ON "products"("category_id");

-- CreateIndex
CREATE INDEX "products_is_fitness_idx" ON "products"("is_fitness");

-- CreateIndex
CREATE UNIQUE INDEX "admin_users_email_key" ON "admin_users"("email");

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
