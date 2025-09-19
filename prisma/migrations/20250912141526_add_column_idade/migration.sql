/*
  Warnings:

  - Added the required column `idade` to the `candidatas` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `candidatas` ADD COLUMN `idade` INTEGER NOT NULL;
