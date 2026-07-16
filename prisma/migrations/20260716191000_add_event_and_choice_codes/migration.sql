/*
  Warnings:

  - A unique constraint covering the columns `[choiceCode]` on the table `Choice` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[eventCode]` on the table `Event` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `choiceCode` to the `Choice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `eventCode` to the `Event` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Choice" ADD COLUMN     "choiceCode" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "eventCode" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Choice_choiceCode_key" ON "Choice"("choiceCode");

-- CreateIndex
CREATE UNIQUE INDEX "Event_eventCode_key" ON "Event"("eventCode");
