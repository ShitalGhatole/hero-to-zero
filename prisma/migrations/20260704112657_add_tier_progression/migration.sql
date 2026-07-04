/*
  Warnings:

  - Added the required column `title` to the `Tier` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "PlayerState" ADD COLUMN     "currentTierId" INTEGER;

-- AlterTable
ALTER TABLE "Tier" ADD COLUMN     "title" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "PlayerState" ADD CONSTRAINT "PlayerState_currentTierId_fkey" FOREIGN KEY ("currentTierId") REFERENCES "Tier"("id") ON DELETE SET NULL ON UPDATE CASCADE;
