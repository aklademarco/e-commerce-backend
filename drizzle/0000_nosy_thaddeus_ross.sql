CREATE TABLE "EM_products" (
	"id" uuid PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" varchar NOT NULL,
	"price" numeric(10, 2) NOT NULL,
	"images" jsonb NOT NULL,
	"category" varchar(100) NOT NULL,
	"sub_category" varchar(100) NOT NULL,
	"sizes" jsonb DEFAULT '[]'::jsonb,
	"in_Stock" boolean DEFAULT true,
	"best_seller" boolean DEFAULT false,
	"rating" numeric(2, 1) DEFAULT 0,
	"created_At" timestamp DEFAULT now(),
	"updated_At" timestamp DEFAULT now()
);
