-- DropIndex
DROP INDEX "Client_email_key";

-- AlterTable
ALTER TABLE "clientPortal" ALTER COLUMN "updatedAt" DROP NOT NULL;
