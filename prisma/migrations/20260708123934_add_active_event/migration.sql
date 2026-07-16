/*
  Warnings:

  - Made the column `currentTierId` on table `PlayerState` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "PlayerState" DROP CONSTRAINT "PlayerState_currentTierId_fkey";

-- AlterTable
ALTER TABLE "PlayerState" ADD COLUMN     "activeEventId" INTEGER,
ALTER COLUMN "currentTierId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "PlayerState" ADD CONSTRAINT "PlayerState_currentTierId_fkey" FOREIGN KEY ("currentTierId") REFERENCES "Tier"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PlayerState" ADD CONSTRAINT "PlayerState_activeEventId_fkey" FOREIGN KEY ("activeEventId") REFERENCES "Event"("id") ON DELETE SET NULL ON UPDATE CASCADE;
