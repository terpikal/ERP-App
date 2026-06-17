CREATE TABLE "core_business_modules" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"business_id" bigint NOT NULL,
	"module_id" bigint NOT NULL,
	"status" text DEFAULT 'active' NOT NULL,
	"activated_at" timestamp with time zone,
	"deactivated_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "core_business_modules_status_check" CHECK ("core_business_modules"."status" in ('active', 'inactive', 'trial', 'locked'))
);
--> statement-breakpoint
CREATE TABLE "core_businesses" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"slug" text NOT NULL,
	"industry" text,
	"plan_key" text DEFAULT 'trial' NOT NULL,
	"subscription_status" text DEFAULT 'trialing' NOT NULL,
	"trial_ends_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "core_businesses_subscription_status_check" CHECK ("core_businesses"."subscription_status" in ('trialing', 'active', 'past_due', 'paused', 'cancelled'))
);
--> statement-breakpoint
CREATE TABLE "core_invitations" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"business_id" bigint NOT NULL,
	"email" text NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"invited_by_user_id" bigint,
	"accepted_by_user_id" bigint,
	"expires_at" timestamp with time zone,
	"accepted_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "core_invitations_status_check" CHECK ("core_invitations"."status" in ('pending', 'accepted', 'expired', 'revoked'))
);
--> statement-breakpoint
CREATE TABLE "core_memberships" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"business_id" bigint NOT NULL,
	"user_id" bigint NOT NULL,
	"status" text DEFAULT 'active' NOT NULL,
	"joined_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "core_memberships_status_check" CHECK ("core_memberships"."status" in ('invited', 'active', 'suspended', 'removed'))
);
--> statement-breakpoint
CREATE TABLE "core_modules" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"key" text NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"route_prefix" text NOT NULL,
	"icon" text,
	"status" text DEFAULT 'active' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "core_modules_status_check" CHECK ("core_modules"."status" in ('active', 'inactive', 'deprecated'))
);
--> statement-breakpoint
CREATE TABLE "core_permissions" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"key" text NOT NULL,
	"module_key" text NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "core_role_permissions" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"role_id" bigint NOT NULL,
	"permission_id" bigint NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "core_roles" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"business_id" bigint NOT NULL,
	"key" text NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"is_system" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "core_user_roles" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"membership_id" bigint NOT NULL,
	"role_id" bigint NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "core_users" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"auth_user_id" text NOT NULL,
	"email" text NOT NULL,
	"display_name" text,
	"avatar_url" text,
	"status" text DEFAULT 'active' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "core_users_status_check" CHECK ("core_users"."status" in ('active', 'invited', 'suspended', 'disabled'))
);
--> statement-breakpoint
ALTER TABLE "core_business_modules" ADD CONSTRAINT "core_business_modules_business_id_core_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."core_businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "core_business_modules" ADD CONSTRAINT "core_business_modules_module_id_core_modules_id_fk" FOREIGN KEY ("module_id") REFERENCES "public"."core_modules"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "core_invitations" ADD CONSTRAINT "core_invitations_business_id_core_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."core_businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "core_invitations" ADD CONSTRAINT "core_invitations_invited_by_user_id_core_users_id_fk" FOREIGN KEY ("invited_by_user_id") REFERENCES "public"."core_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "core_invitations" ADD CONSTRAINT "core_invitations_accepted_by_user_id_core_users_id_fk" FOREIGN KEY ("accepted_by_user_id") REFERENCES "public"."core_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "core_memberships" ADD CONSTRAINT "core_memberships_business_id_core_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."core_businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "core_memberships" ADD CONSTRAINT "core_memberships_user_id_core_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."core_users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "core_role_permissions" ADD CONSTRAINT "core_role_permissions_role_id_core_roles_id_fk" FOREIGN KEY ("role_id") REFERENCES "public"."core_roles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "core_role_permissions" ADD CONSTRAINT "core_role_permissions_permission_id_core_permissions_id_fk" FOREIGN KEY ("permission_id") REFERENCES "public"."core_permissions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "core_roles" ADD CONSTRAINT "core_roles_business_id_core_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."core_businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "core_user_roles" ADD CONSTRAINT "core_user_roles_membership_id_core_memberships_id_fk" FOREIGN KEY ("membership_id") REFERENCES "public"."core_memberships"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "core_user_roles" ADD CONSTRAINT "core_user_roles_role_id_core_roles_id_fk" FOREIGN KEY ("role_id") REFERENCES "public"."core_roles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "core_business_modules_business_module_idx" ON "core_business_modules" USING btree ("business_id","module_id");--> statement-breakpoint
CREATE INDEX "core_business_modules_business_status_idx" ON "core_business_modules" USING btree ("business_id","status");--> statement-breakpoint
CREATE INDEX "core_business_modules_module_id_idx" ON "core_business_modules" USING btree ("module_id");--> statement-breakpoint
CREATE UNIQUE INDEX "core_businesses_slug_idx" ON "core_businesses" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "core_businesses_plan_status_idx" ON "core_businesses" USING btree ("plan_key","subscription_status");--> statement-breakpoint
CREATE INDEX "core_invitations_business_email_idx" ON "core_invitations" USING btree ("business_id","email");--> statement-breakpoint
CREATE INDEX "core_invitations_business_status_idx" ON "core_invitations" USING btree ("business_id","status");--> statement-breakpoint
CREATE INDEX "core_invitations_invited_by_user_id_idx" ON "core_invitations" USING btree ("invited_by_user_id");--> statement-breakpoint
CREATE INDEX "core_invitations_accepted_by_user_id_idx" ON "core_invitations" USING btree ("accepted_by_user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "core_memberships_business_user_idx" ON "core_memberships" USING btree ("business_id","user_id");--> statement-breakpoint
CREATE INDEX "core_memberships_user_status_idx" ON "core_memberships" USING btree ("user_id","status");--> statement-breakpoint
CREATE INDEX "core_memberships_business_status_idx" ON "core_memberships" USING btree ("business_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "core_modules_key_idx" ON "core_modules" USING btree ("key");--> statement-breakpoint
CREATE INDEX "core_modules_status_idx" ON "core_modules" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "core_permissions_key_idx" ON "core_permissions" USING btree ("key");--> statement-breakpoint
CREATE INDEX "core_permissions_module_key_idx" ON "core_permissions" USING btree ("module_key");--> statement-breakpoint
CREATE UNIQUE INDEX "core_role_permissions_role_permission_idx" ON "core_role_permissions" USING btree ("role_id","permission_id");--> statement-breakpoint
CREATE INDEX "core_role_permissions_permission_id_idx" ON "core_role_permissions" USING btree ("permission_id");--> statement-breakpoint
CREATE UNIQUE INDEX "core_roles_business_key_idx" ON "core_roles" USING btree ("business_id","key");--> statement-breakpoint
CREATE INDEX "core_roles_business_id_idx" ON "core_roles" USING btree ("business_id");--> statement-breakpoint
CREATE UNIQUE INDEX "core_user_roles_membership_role_idx" ON "core_user_roles" USING btree ("membership_id","role_id");--> statement-breakpoint
CREATE INDEX "core_user_roles_role_id_idx" ON "core_user_roles" USING btree ("role_id");--> statement-breakpoint
CREATE UNIQUE INDEX "core_users_auth_user_id_idx" ON "core_users" USING btree ("auth_user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "core_users_email_idx" ON "core_users" USING btree ("email");