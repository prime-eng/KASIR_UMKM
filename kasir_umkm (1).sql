-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jun 05, 2026 at 03:52 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `kasir_umkm`
--

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000001_create_cache_table', 1),
(2, '0001_01_01_000002_create_jobs_table', 1),
(3, '2025_01_01_000002_create_t_produk_table', 1),
(4, '2026_04_21_010238_create_t_transaksi_table', 1),
(5, '2026_04_21_010446_create_t_transaksi_detail_table', 1),
(6, '2026_04_21_010632_create_t_log_stok_table', 1),
(7, '2026_04_21_011514_create_users_table', 1),
(8, '2026_04_21_015647_create_personal_access_tokens_table', 1),
(9, '2026_04_21_024226_create_sessions_table', 1),
(10, '2026_04_21_024651_modify_tokenable_id_in_personal_access_tokens_table', 1);

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\User', 'ARFADM26002', 'auth_token', 'f70158d005912dd06bb38d25989600f7eaf9a6a30d58cb3f3602926d928a71ad', '[\"*\"]', NULL, NULL, '2026-04-23 07:21:18', '2026-04-23 07:21:18'),
(2, 'App\\Models\\User', 'ARFADM26003', 'auth_token', 'bd481d51edeca3526ed17da14e2b5b8a3f1e47a21679a8bbf0815119b2387621', '[\"*\"]', NULL, NULL, '2026-04-23 07:22:02', '2026-04-23 07:22:02'),
(3, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '8af54abec90013eb57b891dcec9bc57fdfe8aa41925c38a283547f42c3c92952', '[\"*\"]', NULL, NULL, '2026-04-23 07:23:25', '2026-04-23 07:23:25'),
(4, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '26d945661cdb240df27e60f1f14d032ee19f1fd2b8cdf1cf5493833140e1dbd4', '[\"*\"]', NULL, NULL, '2026-04-23 07:36:09', '2026-04-23 07:36:09'),
(5, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '477241fb9a626bf10bfd982102de7a7d642b6da575897171989cf0924231e469', '[\"*\"]', NULL, NULL, '2026-04-23 07:36:29', '2026-04-23 07:36:29'),
(6, 'App\\Models\\User', 'ARFKSR26001', 'auth_token', '4b67a851ae1dd62adebf0e78c894e23d2b6bd94716d3e5394ccc6cd50650e883', '[\"*\"]', '2026-04-23 09:50:30', NULL, '2026-04-23 07:37:04', '2026-04-23 09:50:30'),
(7, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '9a70f87d0647fb1fc48e358712a1cc30325a9693565afafa26c5c110d87a79e0', '[\"*\"]', '2026-04-23 09:49:53', NULL, '2026-04-23 07:51:19', '2026-04-23 09:49:53'),
(8, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '6cf917dc5b87fd6b6f09a896d7244ac693742ff755daf76de2099093908e6b9d', '[\"*\"]', '2026-04-23 12:37:08', NULL, '2026-04-23 09:50:03', '2026-04-23 12:37:08'),
(9, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', 'ac48fc4630eabc75071de8d5e5f16e74d6eea9d95a0a9431acc8885db0bd899e', '[\"*\"]', '2026-04-23 10:30:46', NULL, '2026-04-23 10:09:19', '2026-04-23 10:30:46'),
(10, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', '73c38ca1650a778e016cfeb964c92769c6b4f860c9bbebaf382f6af7dd907995', '[\"*\"]', '2026-04-23 10:39:34', NULL, '2026-04-23 10:34:16', '2026-04-23 10:39:34'),
(11, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', 'a70523068bab20a992e2fce55baf6bae1c66fa4057f5cd59d986503c174d3f1f', '[\"*\"]', NULL, NULL, '2026-04-23 12:23:21', '2026-04-23 12:23:21'),
(12, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '136a780c701e3551552b464356a3b7e23881dccabe659934a8fe3b7c91a83e92', '[\"*\"]', NULL, NULL, '2026-04-23 12:37:15', '2026-04-23 12:37:15'),
(13, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '4b48710e8ee37e754b493b53ccf8af0cadc5a0e8c5711bcb6cbb4774aa679c7a', '[\"*\"]', NULL, NULL, '2026-04-23 12:37:25', '2026-04-23 12:37:25'),
(14, 'App\\Models\\User', 'ARFADM26002', 'auth_token', '63504954d7800c44780c40cb83f572cc83e6903d8dd1dfc0027e7a6f537a28ca', '[\"*\"]', NULL, NULL, '2026-04-23 12:38:21', '2026-04-23 12:38:21'),
(15, 'App\\Models\\User', 'ARFADM26004', 'auth_token', 'bd7add50a2890eb689ada32f1fdb63000329e8adf35db9f6ea00cdddf1d73385', '[\"*\"]', NULL, NULL, '2026-04-23 12:41:06', '2026-04-23 12:41:06'),
(16, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', '9cfa244143303a2e7d6054fa9dcba3d2aafeb6b14a9059f1ddbecf985fdb58bb', '[\"*\"]', NULL, NULL, '2026-04-23 12:41:29', '2026-04-23 12:41:29'),
(17, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', 'e3e1eb3c46a9d972796cd19e314dec1cc0c771e79c2bee67f94aeb3077ee120b', '[\"*\"]', NULL, NULL, '2026-04-23 12:42:39', '2026-04-23 12:42:39'),
(18, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '79b41d0e6a8e73192b569e62b1e5d528015502716507c0a09b2e346fdab11aaa', '[\"*\"]', NULL, NULL, '2026-04-23 12:42:46', '2026-04-23 12:42:46'),
(19, 'App\\Models\\User', 'ARFADM26004', 'auth_token', 'd53fa8afe339ae6727aaf1d4c5ff2c49141310affb9489a0a08202e493868591', '[\"*\"]', NULL, NULL, '2026-04-23 12:44:55', '2026-04-23 12:44:55'),
(20, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', '69fb6b59959b22ffb2f62986d7bb829479d4d47b033c529effdb8fe0e3365bb3', '[\"*\"]', NULL, NULL, '2026-04-23 12:44:56', '2026-04-23 12:44:56'),
(21, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '970a801106ad0099a476dc9880b674de0d6f74275bd41b6b48a64141798a166b', '[\"*\"]', NULL, NULL, '2026-04-23 12:45:01', '2026-04-23 12:45:01'),
(22, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '08708f84d63fc937c2749d0cb6397a9de53abebee5630c4aa5b5d731126fdbac', '[\"*\"]', NULL, NULL, '2026-04-23 12:45:11', '2026-04-23 12:45:11'),
(23, 'App\\Models\\User', 'ARFADM26004', 'auth_token', 'b5f227b80018c9fffdc1db0687d90bd3a03c893dfe7e20b9ce162023bf49f1dd', '[\"*\"]', NULL, NULL, '2026-04-23 12:45:13', '2026-04-23 12:45:13'),
(24, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '87e67734d1bea59cfd313db1905fddfd1e1539aaa19eb57d41300a8d59e93edc', '[\"*\"]', NULL, NULL, '2026-04-23 12:45:14', '2026-04-23 12:45:14'),
(25, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '1bc920fc1e34cf4e978e7529ad122ec33fa21a4426a9708cdd4a82803db1d889', '[\"*\"]', NULL, NULL, '2026-04-23 12:45:20', '2026-04-23 12:45:20'),
(26, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', '1910e22d8a7a9ecd965532c8184442b70b57deff060daddb43855a99ab8ad287', '[\"*\"]', NULL, NULL, '2026-04-23 12:45:31', '2026-04-23 12:45:31'),
(27, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '082bebb5eae4021cd29086374ad057791fb752135f96597f626090e8ce56a6f3', '[\"*\"]', '2026-04-23 12:49:22', NULL, '2026-04-23 12:49:18', '2026-04-23 12:49:22'),
(28, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '85792dd684b1f1a94706c3607b0cdb1085017373b0844e35dc28b8ca730530e4', '[\"*\"]', '2026-04-23 12:50:06', NULL, '2026-04-23 12:49:28', '2026-04-23 12:50:06'),
(29, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', 'efcbb67e4e4cb6a2f79a66600032bf92b61fd465302b294027bc3575b16bda9a', '[\"*\"]', '2026-04-23 12:49:57', NULL, '2026-04-23 12:49:28', '2026-04-23 12:49:57'),
(30, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', 'fdd5387c3ce59c781a104e4f0f997191437641970e6eb6beca970c8f9df45444', '[\"*\"]', '2026-04-23 20:27:17', NULL, '2026-04-23 19:18:50', '2026-04-23 20:27:17'),
(31, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '7b4e6603f9470ebd30844b8d21efe787049df1e56c33dbbc9cacd410b28bb78b', '[\"*\"]', '2026-04-23 20:27:30', NULL, '2026-04-23 19:19:06', '2026-04-23 20:27:30'),
(32, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '82bac45ba65d3d619f68ed8a9f6ebaae974797caa91995b6116169a38d5a9042', '[\"*\"]', '2026-04-24 08:49:40', NULL, '2026-04-24 08:47:32', '2026-04-24 08:49:40'),
(33, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', '091402c03bcf46c599be324eec350e974b26f58ac2857130bc9157cd382b5527', '[\"*\"]', '2026-04-24 08:49:35', NULL, '2026-04-24 08:47:34', '2026-04-24 08:49:35'),
(34, 'App\\Models\\User', 'ARFADM26004', 'auth_token', 'de556853c8dfe8f8502c81e1cf7ded8580731287bca26122738c6ecc08e96060', '[\"*\"]', '2026-04-24 09:54:19', NULL, '2026-04-24 09:01:58', '2026-04-24 09:54:19'),
(35, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', 'ffd411cacb3418da8adc50655d1884e4c908ce447ab638426c111a9ff63f14c4', '[\"*\"]', '2026-04-24 09:54:36', NULL, '2026-04-24 09:02:00', '2026-04-24 09:54:36'),
(36, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', '56a82547450a79c50c0fe0349e6bcd73b4bba2390289f828ad0e907b34030b84', '[\"*\"]', '2026-04-24 23:39:34', NULL, '2026-04-24 23:10:13', '2026-04-24 23:39:34'),
(37, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '34fc31780009e604014568f0f52559675dfbffa1d16010e5b410066a55b331c2', '[\"*\"]', '2026-04-24 23:30:43', NULL, '2026-04-24 23:10:37', '2026-04-24 23:30:43'),
(38, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '121291a6cfd979e86b5263b73f9ee531de6e8a572c41b38a0bbd526562587090', '[\"*\"]', '2026-04-24 23:43:32', NULL, '2026-04-24 23:41:14', '2026-04-24 23:43:32'),
(39, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', '710c7a0788fef5c68341bdd39fd21c390a6e63f535463fac34af9a422544fac7', '[\"*\"]', '2026-04-24 23:42:32', NULL, '2026-04-24 23:41:15', '2026-04-24 23:42:32'),
(40, 'App\\Models\\User', 'ARFKSR26003', 'auth_token', '809a93e117c864c6a9dd55fe837a1ae8a84fb6e8fb148a6fedd80137504fbab2', '[\"*\"]', '2026-04-24 23:43:26', NULL, '2026-04-24 23:42:55', '2026-04-24 23:43:26'),
(41, 'App\\Models\\User', 'ARFKSR26001', 'auth_token', 'b8b9bd9e1dab397c4d934c8a56f6d0dcdea33ed06bc81cfc2cec43f146068929', '[\"*\"]', '2026-04-25 00:04:12', NULL, '2026-04-25 00:04:11', '2026-04-25 00:04:12'),
(42, 'App\\Models\\User', 'ARFKSR26001', 'auth_token', '9ff290404b19cc71cde9d1b762962f07c9c166dc4899fd6f3e5fc9ac91fe7922', '[\"*\"]', '2026-04-25 03:04:19', NULL, '2026-04-25 02:21:15', '2026-04-25 03:04:19'),
(43, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '2bd8946f53be557265f99065cd247233a7bd43356e1571e71ec9c3d7fa1cf879', '[\"*\"]', '2026-04-25 03:03:30', NULL, '2026-04-25 02:21:16', '2026-04-25 03:03:30'),
(44, 'App\\Models\\User', 'ARFKSR26003', 'auth_token', 'd0a604126f6864af331400523ceed0ac9117d0b31870da53fc4ac3a56ea882c7', '[\"*\"]', '2026-04-25 04:57:15', NULL, '2026-04-25 03:04:34', '2026-04-25 04:57:15'),
(45, 'App\\Models\\User', 'ARFADM26004', 'auth_token', 'ca0842dca0debf44ac20f8c05ddd5cb8ce80bc17af0c4ff6f60b2cde8ef8a9ec', '[\"*\"]', '2026-04-26 02:43:57', NULL, '2026-04-26 02:31:01', '2026-04-26 02:43:57'),
(46, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', 'ad15ad18c12ce9e2e8079c645b49b7968c4dc674ad9bb38292ea00c255595712', '[\"*\"]', '2026-04-26 02:43:51', NULL, '2026-04-26 02:31:51', '2026-04-26 02:43:51'),
(47, 'App\\Models\\User', 'ARFADM26004', 'auth_token', 'a68dfdfc0b6ec270e68601c604a8893176255c98b2ecef7d90127415675805fb', '[\"*\"]', '2026-04-26 03:36:34', NULL, '2026-04-26 02:49:09', '2026-04-26 03:36:34'),
(48, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', 'd322ea7bc4af50763bfaeec9f8138b627a39e609c87d6f0139cd3c607d16f383', '[\"*\"]', '2026-04-26 03:53:16', NULL, '2026-04-26 02:49:10', '2026-04-26 03:53:16'),
(49, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', 'f0663c26ef29262822619cbb5f82334fbb6e3b109cdd4ec0948d003307303b70', '[\"*\"]', '2026-04-28 10:39:32', NULL, '2026-04-28 10:08:12', '2026-04-28 10:39:32'),
(50, 'App\\Models\\User', 'ARFADM26004', 'auth_token', 'edb1e7b6c95faf4cb70626bb4c598a021f1ed01903679efb0ba0377d5293d1d0', '[\"*\"]', '2026-04-28 10:39:33', NULL, '2026-04-28 10:08:13', '2026-04-28 10:39:33'),
(51, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '5fdf4e90e5019335aa50c3605575a4fcdcb3c32c853e65dbb664acd66bf08b64', '[\"*\"]', '2026-06-03 06:49:14', NULL, '2026-06-03 06:42:53', '2026-06-03 06:49:14'),
(52, 'App\\Models\\User', 'ARFKSR26002', 'auth_token', '97dd254d03b303018057f6dbdc75e43628753fd584eb0610abe2985df1d9ec55', '[\"*\"]', '2026-06-03 06:59:06', NULL, '2026-06-03 06:49:34', '2026-06-03 06:59:06'),
(53, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '130a9fd7e9a29192cf234f418f28b64bc7c9e853a18a133bebc32e40260984eb', '[\"*\"]', '2026-06-03 10:29:07', NULL, '2026-06-03 07:00:12', '2026-06-03 10:29:07'),
(54, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '9a3a5ab2957e922468890589bb4a85ae9b9d3f631e6eb356e01884e3b0f18c00', '[\"*\"]', '2026-06-04 08:23:21', NULL, '2026-06-04 08:23:17', '2026-06-04 08:23:21'),
(55, 'App\\Models\\User', 'ARFADM26004', 'auth_token', '11baec473a3114b5902815fd33040432f21a470561250397454b947293cbcb4a', '[\"*\"]', '2026-06-04 11:32:17', NULL, '2026-06-04 08:24:03', '2026-06-04 11:32:17');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `t_log_stok`
--

CREATE TABLE `t_log_stok` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `id_produk` bigint(20) UNSIGNED NOT NULL,
  `tipe` varchar(255) NOT NULL,
  `jumlah` int(11) NOT NULL,
  `tanggal` datetime NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `t_produk`
--

CREATE TABLE `t_produk` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `id_produk` varchar(50) NOT NULL,
  `nama_produk` varchar(255) NOT NULL,
  `harga_beli` decimal(15,2) NOT NULL,
  `harga_jual` decimal(15,2) NOT NULL,
  `stok` int(11) NOT NULL DEFAULT 0,
  `stok_minimal` int(11) NOT NULL DEFAULT 5,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `t_produk`
--

INSERT INTO `t_produk` (`id`, `id_produk`, `nama_produk`, `harga_beli`, `harga_jual`, `stok`, `stok_minimal`, `created_at`, `updated_at`) VALUES
(5, 'IDM2026004', 'INDOMIE', 3000.00, 4500.00, 10, 0, '2026-04-23 20:07:20', '2026-06-03 06:51:13'),
(6, 'RYC2026001', 'ROYCO', 1000.00, 2000.00, 0, 20, '2026-04-23 20:08:12', '2026-04-23 20:16:45'),
(7, 'TGL2026001', 'Teh Gelas', 500.00, 1500.00, 0, 5, '2026-04-28 10:08:59', '2026-04-28 10:09:21');

-- --------------------------------------------------------

--
-- Table structure for table `t_transaksi`
--

CREATE TABLE `t_transaksi` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `id_transaksi` varchar(50) NOT NULL,
  `tanggal_transaksi` datetime NOT NULL,
  `total_harga` decimal(15,2) NOT NULL,
  `bayar` decimal(15,2) NOT NULL,
  `kembali` decimal(15,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `t_transaksi`
--

INSERT INTO `t_transaksi` (`id`, `id_transaksi`, `tanggal_transaksi`, `total_harga`, `bayar`, `kembali`, `created_at`, `updated_at`) VALUES
(9, 'TRX-20260423155035', '2026-04-23 15:50:35', 2000.00, 2000.00, 0.00, '2026-04-23 08:50:35', '2026-04-23 08:50:35'),
(10, 'TRX-20260423155140', '2026-04-23 15:51:40', 13000.00, 15000.00, 2000.00, '2026-04-23 08:51:40', '2026-04-23 08:51:40'),
(11, 'TRX-20260423160217', '2026-04-23 16:02:17', 6500.00, 7000.00, 500.00, '2026-04-23 09:02:17', '2026-04-23 09:02:17'),
(12, 'TRX-20260423160744', '2026-04-23 16:07:44', 6500.00, 7000.00, 500.00, NULL, NULL),
(13, 'TRX-20260423161926', '2026-04-23 16:19:26', 6500.00, 7000.00, 500.00, NULL, NULL),
(14, 'TRX-20260423162457', '2026-04-23 16:24:57', 6500.00, 7000.00, 500.00, NULL, NULL),
(15, 'TRX-20260423165030', '2026-04-23 16:50:30', 17500.00, 20000.00, 2500.00, NULL, NULL),
(16, 'TRX260423001', '2026-04-23 17:25:12', 6500.00, 7000.00, 500.00, NULL, NULL),
(35, 'TRX260423002', '2026-04-23 17:39:34', 6500.00, 6500.00, 0.00, NULL, NULL),
(36, 'TRX260423003', '2026-04-23 19:49:57', 58500.00, 59000.00, 500.00, NULL, NULL),
(37, 'TRX260424001', '2026-04-24 03:16:45', 198000.00, 200000.00, 2000.00, NULL, NULL),
(38, 'TRX260425001', '2026-04-25 06:19:44', 90000.00, 100000.00, 10000.00, NULL, NULL),
(39, 'TRX260425002', '2026-04-25 06:30:56', 27000.00, 30000.00, 3000.00, NULL, NULL),
(40, 'TRX260425003', '2026-04-25 06:32:00', 9000.00, 10000.00, 1000.00, NULL, NULL),
(41, 'TRX260425004', '2026-04-25 06:33:32', 9000.00, 10000.00, 1000.00, NULL, NULL),
(42, 'TRX260425005', '2026-04-25 06:35:17', 4500.00, 5000.00, 500.00, NULL, NULL),
(43, 'TRX260425006', '2026-04-25 06:39:33', 4500.00, 5000.00, 500.00, NULL, NULL),
(44, 'TRX260425007', '2026-04-25 06:41:50', 31500.00, 32000.00, 500.00, NULL, NULL),
(45, 'TRX260425008', '2026-04-25 06:43:05', 4500.00, 5000.00, 500.00, NULL, NULL),
(46, 'TRX260425009', '2026-04-25 09:33:19', 22500.00, 23000.00, 500.00, NULL, NULL),
(47, 'TRX260425010', '2026-04-25 10:04:18', 4500.00, 5000.00, 500.00, NULL, NULL),
(48, 'TRX260426001', '2026-04-26 10:38:05', 13500.00, 15000.00, 1500.00, NULL, NULL),
(49, 'TRX260428001', '2026-04-28 17:09:21', 30000.00, 50000.00, 20000.00, NULL, NULL),
(50, 'TRX260603001', '2026-06-03 13:50:06', 4500.00, 5000.00, 500.00, NULL, NULL),
(51, 'TRX260603002', '2026-06-03 13:51:13', 4500.00, 5000.00, 500.00, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `t_transaksi_detail`
--

CREATE TABLE `t_transaksi_detail` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `id_transaksi` varchar(50) NOT NULL,
  `id_produk` varchar(50) NOT NULL,
  `qty` int(11) NOT NULL,
  `harga_jual` decimal(15,2) NOT NULL,
  `subtotal` decimal(15,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `t_transaksi_detail`
--

INSERT INTO `t_transaksi_detail` (`id`, `id_transaksi`, `id_produk`, `qty`, `harga_jual`, `subtotal`, `created_at`, `updated_at`) VALUES
(20, 'TRX260424001', 'IDM2026004', 40, 4500.00, 180000.00, NULL, NULL),
(21, 'TRX260424001', 'RYC2026001', 9, 2000.00, 18000.00, NULL, NULL),
(22, 'TRX260425001', 'IDM2026004', 20, 4500.00, 90000.00, NULL, NULL),
(23, 'TRX260425002', 'IDM2026004', 6, 4500.00, 27000.00, NULL, NULL),
(24, 'TRX260425003', 'IDM2026004', 2, 4500.00, 9000.00, NULL, NULL),
(25, 'TRX260425004', 'IDM2026004', 2, 4500.00, 9000.00, NULL, NULL),
(26, 'TRX260425005', 'IDM2026004', 1, 4500.00, 4500.00, NULL, NULL),
(27, 'TRX260425006', 'IDM2026004', 1, 4500.00, 4500.00, NULL, NULL),
(28, 'TRX260425007', 'IDM2026004', 7, 4500.00, 31500.00, NULL, NULL),
(29, 'TRX260425008', 'IDM2026004', 1, 4500.00, 4500.00, NULL, NULL),
(30, 'TRX260425009', 'IDM2026004', 5, 4500.00, 22500.00, NULL, NULL),
(31, 'TRX260425010', 'IDM2026004', 1, 4500.00, 4500.00, NULL, NULL),
(32, 'TRX260426001', 'IDM2026004', 3, 4500.00, 13500.00, NULL, NULL),
(33, 'TRX260428001', 'TGL2026001', 20, 1500.00, 30000.00, NULL, NULL),
(34, 'TRX260603001', 'IDM2026004', 1, 4500.00, 4500.00, NULL, NULL),
(35, 'TRX260603002', 'IDM2026004', 1, 4500.00, 4500.00, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id_user` varchar(255) NOT NULL,
  `nama` varchar(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','kasir') NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id_user`, `nama`, `username`, `password`, `role`, `remember_token`, `created_at`, `updated_at`) VALUES
('ARFADM26001', 'Rafael Adi Permana', 'rafaeladipermana1', '$2y$12$ydm8LD.quOoxtJeccmqX2.FFMOG4p8WL9q8zk5ZdGztr2qViTyO5q', 'admin', NULL, '2026-04-23 07:18:03', '2026-04-23 07:18:03'),
('ARFADM26002', 'Rafael Adi Permana', 'RAP2', '$2y$12$6g1GlXQTwkoM4T9jb3xR9u5lhwEf7KVLBOsK5C9I6pXMCjV0HgYAC', 'admin', NULL, '2026-04-23 07:20:59', '2026-04-23 07:20:59'),
('ARFADM26003', 'Rafael Adi Permana', 'rafaeladipermana3', '$2y$12$UAqRcQD.Rf6cJAeo32Vy9.apsYXnoZ5e95.I.PXJgDn/sabFDr4lG', 'admin', NULL, '2026-04-23 07:21:46', '2026-04-23 07:21:46'),
('ARFADM26004', 'Rafael Adi Permana', 'RAPADM26004', '$2y$12$pKLxaNRIJFqU7KJSonFxd.AH6EVduPu3zZDgzDPQY/IOc1S0iH4q.', 'admin', NULL, '2026-04-23 07:23:14', '2026-04-23 07:23:14'),
('ARFKSR26001', 'Rafael Adi Permana', 'RAPKSR26001', '$2y$12$Iso1g2pA7QHevxiHuCBRGuiQvZmumcBfJlLKjm5x/OYazpg/X12/e', 'kasir', NULL, '2026-04-23 07:36:50', '2026-04-23 07:36:50'),
('ARFKSR26002', 'Salma Azizah', 'SAKSR26002', '$2y$12$.NsMiBf9GVvoQGeO7BZyvOaeSX6ulZSnVI.HGgvpEqAlxJlm/1m9m', 'kasir', NULL, '2026-04-23 10:08:59', '2026-04-23 10:08:59'),
('ARFKSR26003', 'Cristiano Ronaldo', 'CRKSR26003', '$2y$12$nODUoKEnM2VjYy/BUDf9JeRoJiyjRZ3/4ajABsEqZ24zoFuTaXhzS', 'kasir', NULL, '2026-04-24 23:42:44', '2026-04-24 23:42:44');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `t_log_stok`
--
ALTER TABLE `t_log_stok`
  ADD PRIMARY KEY (`id`),
  ADD KEY `t_log_stok_id_produk_foreign` (`id_produk`);

--
-- Indexes for table `t_produk`
--
ALTER TABLE `t_produk`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `t_produk_id_produk_unique` (`id_produk`);

--
-- Indexes for table `t_transaksi`
--
ALTER TABLE `t_transaksi`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `t_transaksi_id_transaksi_unique` (`id_transaksi`);

--
-- Indexes for table `t_transaksi_detail`
--
ALTER TABLE `t_transaksi_detail`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_detail_transaksi` (`id_transaksi`),
  ADD KEY `fk_detail_produk` (`id_produk`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id_user`),
  ADD UNIQUE KEY `users_username_unique` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=56;

--
-- AUTO_INCREMENT for table `t_log_stok`
--
ALTER TABLE `t_log_stok`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `t_produk`
--
ALTER TABLE `t_produk`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `t_transaksi`
--
ALTER TABLE `t_transaksi`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=52;

--
-- AUTO_INCREMENT for table `t_transaksi_detail`
--
ALTER TABLE `t_transaksi_detail`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `t_log_stok`
--
ALTER TABLE `t_log_stok`
  ADD CONSTRAINT `t_log_stok_id_produk_foreign` FOREIGN KEY (`id_produk`) REFERENCES `t_produk` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `t_transaksi_detail`
--
ALTER TABLE `t_transaksi_detail`
  ADD CONSTRAINT `fk_detail_produk` FOREIGN KEY (`id_produk`) REFERENCES `t_produk` (`id_produk`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_detail_transaksi` FOREIGN KEY (`id_transaksi`) REFERENCES `t_transaksi` (`id_transaksi`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
