-- CreateTable
CREATE TABLE "clientPortal" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "clientPortal_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "clientPortal_token_key" ON "clientPortal"("token");

-- CreateIndex
CREATE UNIQUE INDEX "clientPortal_projectId_key" ON "clientPortal"("projectId");

-- AddForeignKey
ALTER TABLE "clientPortal" ADD CONSTRAINT "clientPortal_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
