USE [master];

-- Erstelle Login falls nicht vorhanden
IF NOT EXISTS (SELECT name FROM master.sys.server_principals WHERE name = 'evently')
BEGIN
    CREATE LOGIN [evently] WITH PASSWORD=N'nEj8zPikvZZDX6UgTbHJfDvE68ApXyfezG', DEFAULT_DATABASE=[master], CHECK_EXPIRATION=OFF, CHECK_POLICY=OFF;
    PRINT 'Login evently created successfully.';
END
ELSE
BEGIN
    PRINT 'Login evently already exists.';
END;

-- Erstelle Datenbank falls nicht vorhanden
IF NOT EXISTS (SELECT * FROM master.sys.databases WHERE name='evently')
BEGIN
    CREATE DATABASE [evently] COLLATE Latin1_General_CI_AS;
    ALTER DATABASE [evently] SET RECOVERY SIMPLE;
    PRINT 'Database evently created successfully.';
END
ELSE
BEGIN
    PRINT 'Database evently already exists.';
END;
GO

-- Wechsle zur evently Datenbank
USE [evently];

-- Erstelle Datenbankbenutzer falls nicht vorhanden
IF NOT EXISTS (SELECT * FROM sys.database_principals WHERE name = 'evently')
BEGIN
    CREATE USER [evently] FOR LOGIN [evently] WITH DEFAULT_SCHEMA=[dbo];
    ALTER ROLE [db_owner] ADD MEMBER [evently];
    PRINT 'User evently created and added to db_owner role.';
END
ELSE
BEGIN
    PRINT 'User evently already exists.';
END;
GO

PRINT 'Database initialization completed successfully!';
