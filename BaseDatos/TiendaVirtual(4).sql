-- MySQL dump 10.13  Distrib 8.0.38, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: asctiendavirtual
-- ------------------------------------------------------
-- Server version	8.0.38

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `administrador`
--

DROP TABLE IF EXISTS `administrador`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `administrador` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `ID_Usuario` int DEFAULT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `ID_Usuario` (`ID_Usuario`),
  CONSTRAINT `administrador_ibfk_1` FOREIGN KEY (`ID_Usuario`) REFERENCES `usuario` (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `administrador`
--

LOCK TABLES `administrador` WRITE;
/*!40000 ALTER TABLE `administrador` DISABLE KEYS */;
/*!40000 ALTER TABLE `administrador` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `carrito_temporal`
--

DROP TABLE IF EXISTS `carrito_temporal`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `carrito_temporal` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `ID_Usuario` int NOT NULL,
  `ID_Zapatilla_Talla` int NOT NULL,
  `Cantidad` int NOT NULL,
  `Sub_Total` decimal(10,2) NOT NULL,
  PRIMARY KEY (`ID`),
  KEY `ID_Usuario` (`ID_Usuario`),
  KEY `ID_Zapatilla_Talla` (`ID_Zapatilla_Talla`),
  CONSTRAINT `carrito_temporal_ibfk_1` FOREIGN KEY (`ID_Usuario`) REFERENCES `usuario` (`ID`),
  CONSTRAINT `carrito_temporal_ibfk_2` FOREIGN KEY (`ID_Zapatilla_Talla`) REFERENCES `zapatilla_talla` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=200 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carrito_temporal`
--

LOCK TABLES `carrito_temporal` WRITE;
/*!40000 ALTER TABLE `carrito_temporal` DISABLE KEYS */;
/*!40000 ALTER TABLE `carrito_temporal` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `detalle_pedido`
--

DROP TABLE IF EXISTS `detalle_pedido`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `detalle_pedido` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `Cantidad_Pedido` int NOT NULL,
  `Precio_Compra` decimal(10,2) NOT NULL,
  `ID_Zapatilla_Talla` int DEFAULT NULL,
  `Sub_Total` decimal(10,2) NOT NULL,
  `ID_Administrador` int DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `ID_Zapatilla_Talla` (`ID_Zapatilla_Talla`),
  KEY `ID_Administrador` (`ID_Administrador`),
  CONSTRAINT `detalle_pedido_ibfk_1` FOREIGN KEY (`ID_Zapatilla_Talla`) REFERENCES `zapatilla_talla` (`ID`),
  CONSTRAINT `detalle_pedido_ibfk_2` FOREIGN KEY (`ID_Administrador`) REFERENCES `administrador` (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `detalle_pedido`
--

LOCK TABLES `detalle_pedido` WRITE;
/*!40000 ALTER TABLE `detalle_pedido` DISABLE KEYS */;
/*!40000 ALTER TABLE `detalle_pedido` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `marca`
--

DROP TABLE IF EXISTS `marca`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `marca` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `Marca` varchar(100) NOT NULL,
  `Imagen` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `marca`
--

LOCK TABLES `marca` WRITE;
/*!40000 ALTER TABLE `marca` DISABLE KEYS */;
INSERT INTO `marca` VALUES (1,'adidas','./img/logoMarcas/Logo-adidas.jpeg'),(6,'puma','./img/logoMarcas/Logo-puma.jpeg'),(7,'converse','./img/logoMarcas/Logo-converse.jpeg'),(8,'asics','./img/logoMarcas/Logo-asics.jpeg'),(9,'nike','./img/logoMarcas/Logo-nike.jpeg'),(10,'reebock','./img/logoMarcas/Logo-reebock.jpeg'),(11,'saucony','./img/logoMarcas/Logo-saucony.jpeg'),(12,'tigres','./img/logoMarcas/Logo-tigre.jpeg');
/*!40000 ALTER TABLE `marca` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pre_venta`
--

DROP TABLE IF EXISTS `pre_venta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pre_venta` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `Cantidad` int NOT NULL,
  `Sub_Total` decimal(10,2) NOT NULL,
  `ID_Venta` int DEFAULT NULL,
  `ID_Zapatilla_Talla` int DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `ID_Venta` (`ID_Venta`),
  KEY `ID_Zapatilla_Talla` (`ID_Zapatilla_Talla`),
  CONSTRAINT `pre_venta_ibfk_1` FOREIGN KEY (`ID_Venta`) REFERENCES `venta` (`ID`),
  CONSTRAINT `pre_venta_ibfk_2` FOREIGN KEY (`ID_Zapatilla_Talla`) REFERENCES `zapatilla_talla` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=126 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pre_venta`
--

LOCK TABLES `pre_venta` WRITE;
/*!40000 ALTER TABLE `pre_venta` DISABLE KEYS */;
INSERT INTO `pre_venta` VALUES (96,1,110.99,53,10),(97,1,110.99,54,10),(98,1,110.99,54,10),(99,1,100.99,55,16),(100,1,100.99,56,1),(101,1,100.99,57,1),(102,1,100.99,57,1),(103,1,110.99,58,10),(104,1,105.99,58,15),(105,1,100.99,59,1),(106,2,221.98,60,11),(107,2,211.98,60,15),(108,2,211.98,60,15),(109,2,221.98,61,19),(110,1,107.99,61,25),(115,1,112.99,64,11),(116,2,225.98,64,11),(117,1,110.99,64,10),(118,2,225.98,64,11),(119,2,225.98,65,11),(120,9,998.91,66,10),(121,10,1129.90,67,20),(122,1,105.99,67,15),(123,4,451.96,68,20),(124,1,110.99,68,19),(125,6,605.94,69,1);
/*!40000 ALTER TABLE `pre_venta` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `receptor`
--

DROP TABLE IF EXISTS `receptor`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `receptor` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `Nombre` varchar(100) NOT NULL,
  `Direccion` varchar(255) DEFAULT NULL,
  `ID_Usuario` int DEFAULT NULL,
  `Telefono` int DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `ID_Usuario` (`ID_Usuario`),
  CONSTRAINT `receptor_ibfk_1` FOREIGN KEY (`ID_Usuario`) REFERENCES `usuario` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=75 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `receptor`
--

LOCK TABLES `receptor` WRITE;
/*!40000 ALTER TABLE `receptor` DISABLE KEYS */;
INSERT INTO `receptor` VALUES (1,'eweqweqwe','mzj lt 7 la florida huertos de manchay',NULL,987654321),(2,'eweqweqwe','mzj lt 7 la florida huertos de manchay',NULL,987654321),(3,'DASDADASD','mzj lt 7 la florida huertos de manchay',4,931982374),(4,'EQWEQWE','mzj lt 78 la florida huertos de manchay',4,987654321),(5,'EQWEQWE','mzj lt 78 la florida huertos de manchay',4,987654321),(6,'EQWEQWE','mzj lt 78 la florida huertos de manchay',4,987654321),(7,'zzzzzzzzz','zzzzzzzzzzz',4,987656789),(8,'ssssssssss','sssssssssssss',4,131243543),(9,'ssssssssss','sssssssssssss',4,131243543),(10,'aaaaaaaa','sssssssssssss',4,131243543),(11,'aaaaaaaa','sssssssssssss',4,131243543),(12,'aaaaaaaa','sssssssssssss',4,131243543),(14,'aaaaaaaa','sssssssdddddddd',4,131243543),(15,'aaaaaaaa','sssssssdddddddd',4,131243543),(16,'MARIA ELENA','mzj lt 7 la florida huertos de manchay',4,931982734),(17,'guilfredo yosimar','mzj lt 7 la florida huertos de manchay',4,987878623),(18,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987876532),(19,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987876532),(20,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987876532),(21,'felipe ','mzj lt 7 la florida huertos de manchay',4,987654321),(22,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987654321),(23,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987654321),(24,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987654321),(25,'dasdasdasd','mzj lt 7 la florida huertos de manchay',4,987678765),(26,'dasdasdasd','mzj lt 7 la florida huertos de manchay',4,987678765),(27,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987837465),(28,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987656787),(29,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987656787),(30,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987876536),(31,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987847364),(32,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987876545),(33,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987656787),(34,'fabian','mzj lt 7 la florida huertos de manchay',4,987676565),(35,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,937462536),(36,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987827364),(37,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987384657),(38,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987837465),(39,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987836253),(40,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987827362),(41,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987362543),(42,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,989736462),(43,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,978374834),(44,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,978374625),(45,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,978374625),(46,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987673645),(47,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987673645),(48,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987673647),(49,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987876565),(50,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987876565),(51,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987876565),(52,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987672635),(53,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987672635),(54,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,938476354),(55,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,978765463),(56,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,978765463),(57,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,978654345),(58,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,967825637),(59,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,967825637),(60,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987364522),(61,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,983647622),(62,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,983647622),(63,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,986754356),(64,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987676545),(65,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,978654565),(66,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,978654565),(69,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987678765),(70,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987678765),(71,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987678765),(72,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,986545432),(73,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,984738732),(74,'hernesto pimentel','mzj lt 7 la florida huertos de manchay',4,987654567);
/*!40000 ALTER TABLE `receptor` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `talla`
--

DROP TABLE IF EXISTS `talla`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `talla` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `Talla` varchar(10) NOT NULL,
  PRIMARY KEY (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `talla`
--

LOCK TABLES `talla` WRITE;
/*!40000 ALTER TABLE `talla` DISABLE KEYS */;
INSERT INTO `talla` VALUES (1,'37'),(2,'38'),(3,'39'),(4,'40'),(5,'41'),(6,'42'),(7,'43'),(8,'44'),(9,'45');
/*!40000 ALTER TABLE `talla` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tarjeta`
--

DROP TABLE IF EXISTS `tarjeta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tarjeta` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `Numero_Tarjeta` varchar(16) NOT NULL,
  `Nombre_Titular` varchar(100) NOT NULL,
  `Fecha_Vencimiento` varchar(10) DEFAULT NULL,
  PRIMARY KEY (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=77 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tarjeta`
--

LOCK TABLES `tarjeta` WRITE;
/*!40000 ALTER TABLE `tarjeta` DISABLE KEYS */;
INSERT INTO `tarjeta` VALUES (60,'2345432233421234','juan diego flores','06/26'),(61,'2345432233421234','juan diego flores','06/27'),(62,'2345345432223433','juan diego flores','09/25'),(63,'2143243242343242','juan diego flores','09/26'),(64,'2143243242343242','juan diego flores','09/26'),(65,'5254353453453534','juan diego flores','12/26'),(66,'6555434345352344','juan diego flores','12/29'),(67,'4232355453543534','juan diego flores','12/25'),(68,'4342352342343242','juan diego flores','12/28'),(71,'3214324234234234','juan diego flores','11/26'),(72,'3214324234234234','juan diego flores','11/26'),(73,'3214324234234234','juan diego flores','11/26'),(74,'4324234234234234','juan diego flores','07/27'),(75,'3124342342342342','juan diego flores','12/27'),(76,'2131241241342141','juan diego flores','12/29');
/*!40000 ALTER TABLE `tarjeta` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuario`
--

DROP TABLE IF EXISTS `usuario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuario` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `Nombre` varchar(100) NOT NULL,
  `Telefono` varchar(15) DEFAULT NULL,
  `Direccion` varchar(255) DEFAULT NULL,
  `Fecha_Registro` date NOT NULL,
  `Email` varchar(100) NOT NULL,
  `contrasena` varchar(20) DEFAULT NULL,
  `Imagen` varchar(255) DEFAULT NULL,
  `Rol` varchar(50) NOT NULL,
  `Apellido` varchar(100) NOT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `Email` (`Email`)
) ENGINE=InnoDB AUTO_INCREMENT=64 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuario`
--

LOCK TABLES `usuario` WRITE;
/*!40000 ALTER TABLE `usuario` DISABLE KEYS */;
INSERT INTO `usuario` VALUES (4,'Alberto Gonzalo','989876734','123 Calle Principal','2024-08-17','albert@hotmail.com','123456',NULL,'usuario',''),(6,'Armando Rodrigo','989876734','456 Avenida Libertad','2024-09-11','armando.rodriguez@hotmail.com','123456',NULL,'admin',''),(43,'juana','978356256','mzj lt 7 la florida huertos de manchay','2024-10-28','JEFRY_888_222@hotmail.com','A1234567',NULL,'usuario','');
/*!40000 ALTER TABLE `usuario` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `venta`
--

DROP TABLE IF EXISTS `venta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `venta` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `Fecha` date NOT NULL,
  `Hora` time NOT NULL,
  `Total` decimal(10,2) NOT NULL,
  `ID_Tarjeta` int DEFAULT NULL,
  `ID_Usuario` int DEFAULT NULL,
  `ID_Receptor` int DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `ID_Tarjeta` (`ID_Tarjeta`),
  KEY `ID_Usuario` (`ID_Usuario`),
  KEY `ID_Receptor` (`ID_Receptor`),
  CONSTRAINT `venta_ibfk_1` FOREIGN KEY (`ID_Tarjeta`) REFERENCES `tarjeta` (`ID`),
  CONSTRAINT `venta_ibfk_2` FOREIGN KEY (`ID_Usuario`) REFERENCES `usuario` (`ID`),
  CONSTRAINT `venta_ibfk_3` FOREIGN KEY (`ID_Receptor`) REFERENCES `receptor` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=70 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `venta`
--

LOCK TABLES `venta` WRITE;
/*!40000 ALTER TABLE `venta` DISABLE KEYS */;
INSERT INTO `venta` VALUES (53,'2024-09-22','12:36:00',110.99,60,4,58),(54,'2024-09-22','12:36:19',221.98,61,4,59),(55,'2024-09-23','22:17:43',100.99,62,4,60),(56,'2024-09-23','22:18:48',100.99,63,4,61),(57,'2024-09-23','22:19:49',201.98,64,4,62),(58,'2024-09-23','15:20:30',216.98,65,4,63),(59,'2024-09-24','23:13:19',100.99,66,4,64),(60,'2024-09-24','13:25:49',645.94,67,4,65),(61,'2024-09-25','13:28:22',329.97,68,4,66),(64,'2024-09-25','14:05:01',675.94,71,4,69),(65,'2024-09-25','14:06:35',225.98,72,4,70),(66,'2024-09-25','14:07:19',998.91,73,4,71),(67,'2024-09-26','20:41:09',1235.89,74,4,72),(68,'2024-10-22','10:41:24',562.95,75,4,73),(69,'2024-10-22','16:01:06',605.94,76,4,74);
/*!40000 ALTER TABLE `venta` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `zapatilla`
--

DROP TABLE IF EXISTS `zapatilla`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `zapatilla` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `Modelo` varchar(100) NOT NULL,
  `Imagen` varchar(255) DEFAULT NULL,
  `ID_Marca` int DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `ID_Marca` (`ID_Marca`),
  CONSTRAINT `zapatilla_ibfk_1` FOREIGN KEY (`ID_Marca`) REFERENCES `marca` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `zapatilla`
--

LOCK TABLES `zapatilla` WRITE;
/*!40000 ALTER TABLE `zapatilla` DISABLE KEYS */;
INSERT INTO `zapatilla` VALUES (1,'Gazelle Indoor','./img/zapatillas/adidas/Adidas.jpg',1),(4,'Air Force 1 \'07','./img/zapatillas/nike/Nike.jpg',9),(5,'juniors RS-X Efekt','./img/zapatillas/puma/Puma.jpg',6),(6,'Superstar','./img/zapatillas/adidas/Adidas2.jpg',1),(7,'Samba OG','./img/zapatillas/adidas/Samba-OG.jpg',1),(8,'Campus ooS','./img/zapatillas/adidas/Campus-ooS.jpg',1),(9,'Gazelle Bold W','./img/zapatillas/adidas/Gazelle-Bold-W.jpg',1),(10,'Nobuck','./img/zapatillas/adidas/Nobuck.jpg',1),(13,'Superstar XLG','./img/zapatillas/adidas/Superstar-XLG.jpg',1),(14,'Gazelle 3 Stripe','./img/zapatillas/adidas/Gazelle-3-Stripe.jpg',1),(20,'ssddada','/img/zapatillas/nike/1727150360815-558024197-Screenshot_14.jpg',9),(21,'dddddddd','/img/zapatillas/nike/1727151276061-559552446-Screenshot_14.jpg',9);
/*!40000 ALTER TABLE `zapatilla` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `zapatilla_talla`
--

DROP TABLE IF EXISTS `zapatilla_talla`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `zapatilla_talla` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `Cantidad_Stock` int NOT NULL,
  `Precio_Venta` decimal(10,2) NOT NULL,
  `ID_Zapatilla` int DEFAULT NULL,
  `ID_Talla` int DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `ID_Zapatilla` (`ID_Zapatilla`),
  KEY `ID_Talla` (`ID_Talla`),
  CONSTRAINT `zapatilla_talla_ibfk_1` FOREIGN KEY (`ID_Zapatilla`) REFERENCES `zapatilla` (`ID`),
  CONSTRAINT `zapatilla_talla_ibfk_2` FOREIGN KEY (`ID_Talla`) REFERENCES `talla` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=33 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `zapatilla_talla`
--

LOCK TABLES `zapatilla_talla` WRITE;
/*!40000 ALTER TABLE `zapatilla_talla` DISABLE KEYS */;
INSERT INTO `zapatilla_talla` VALUES (1,94,100.99,1,1),(2,45,102.99,1,2),(3,40,104.99,1,3),(4,300,101.99,4,1),(5,57,102.99,4,2),(6,40,104.99,4,3),(7,50,105.99,5,4),(8,45,107.99,5,5),(9,40,109.99,5,6),(10,40,110.99,6,4),(11,38,112.99,6,5),(12,100,114.99,6,6),(13,50,100.99,7,7),(14,45,102.99,7,8),(15,39,105.99,8,4),(16,102,100.99,9,1),(17,45,102.99,9,2),(18,40,104.99,9,3),(19,49,110.99,10,7),(20,31,112.99,10,8),(21,40,115.99,13,7),(22,35,117.99,13,8),(23,70,100.99,14,1),(24,50,105.99,14,2),(25,50,107.99,14,3),(31,12,123.99,20,1),(32,54,123.99,21,2);
/*!40000 ALTER TABLE `zapatilla_talla` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2024-11-23 10:07:41
