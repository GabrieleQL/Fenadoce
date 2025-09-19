-- CreateTable
CREATE TABLE `candidatas` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(40) NOT NULL,
    `clube` VARCHAR(30) NOT NULL,
    `escolaridade` ENUM('Médio', 'Graduação', 'Pós_Graduação') NOT NULL,
    `sonho` VARCHAR(255) NOT NULL,
    `numVotos` INTEGER NOT NULL DEFAULT 0,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `clientes` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(40) NOT NULL,
    `cpf` VARCHAR(11) NOT NULL,
    `email` VARCHAR(80) NOT NULL,
    `cidade` VARCHAR(30) NOT NULL,

    UNIQUE INDEX `clientes_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `votos` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `clienteID` INTEGER NOT NULL,
    `candidataID` INTEGER NOT NULL,
    `justificativa` VARCHAR(255) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `votos` ADD CONSTRAINT `votos_clienteID_fkey` FOREIGN KEY (`clienteID`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `votos` ADD CONSTRAINT `votos_candidataID_fkey` FOREIGN KEY (`candidataID`) REFERENCES `candidatas`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
