/*
  Warnings:

  - Added the required column `effect` to the `video` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `video` ADD COLUMN `effect` VARCHAR(191) NOT NULL;
