-- WMS Dummy Data for CNC / Manufacturing Company
-- Run this script in your MySQL Database to populate the tables.

SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE `receive_item_details`;
TRUNCATE TABLE `receive_items`;
TRUNCATE TABLE `purchase_order_details`;
TRUNCATE TABLE `purchase_orders`;
TRUNCATE TABLE `log_items`;
TRUNCATE TABLE `log_activities`;
TRUNCATE TABLE `item_warehouses`;
TRUNCATE TABLE `items`;
TRUNCATE TABLE `suppliers`;
TRUNCATE TABLE `warehouses`;
TRUNCATE TABLE `item_categories`;
TRUNCATE TABLE `users`;

SET FOREIGN_KEY_CHECKS = 1;

-- 1. USERS
INSERT INTO `users` (`id`, `uname`, `full_name`, `city`, `password`, `role`, `isActive`, `created_at`, `updated_at`) VALUES
(1, 'admin', 'Administrator System', 'Jakarta', '$2b$10$tZ2zT49X59Q5/wX0gXnEeu2tZ2zT49X59Q5/wX0gXnEeu', 'ADMINISTRATOR', 1, NOW(), NOW()),
(2, 'logistik1', 'Andi Pratama (Logistik)', 'Cikarang', '$2b$10$tZ2zT49X59Q5/wX0gXnEeu2tZ2zT49X59Q5/wX0gXnEeu', 'LOGISTIK', 1, NOW(), NOW()),
(3, 'logistik2', 'Budi Santoso (Logistik)', 'Karawang', '$2b$10$tZ2zT49X59Q5/wX0gXnEeu2tZ2zT49X59Q5/wX0gXnEeu', 'LOGISTIK', 1, NOW(), NOW());

-- 2. ITEM CATEGORIES
INSERT INTO `item_categories` (`id`, `category_name`, `description`, `isActive`, `created_at`, `updated_at`) VALUES
(1, 'Cutting Tools', 'End mills, drills, inserts, taps, and reamers', 1, NOW(), NOW()),
(2, 'Measuring Tools', 'Calipers, micrometers, gauges, and indicators', 1, NOW(), NOW()),
(3, 'Raw Materials', 'Aluminum, steel, brass, and plastics', 1, NOW(), NOW()),
(4, 'Machine Spare Parts', 'Spindles, chucks, belts, filters, and bearings', 1, NOW(), NOW()),
(5, 'Lubricants & Coolants', 'Cutting fluids, machine oils, and greases', 1, NOW(), NOW()),
(6, 'Fasteners', 'Bolts, nuts, screws, washers, and pins', 1, NOW(), NOW()),
(7, 'Safety Equipment (PPE)', 'Gloves, glasses, ear protection, and safety shoes', 1, NOW(), NOW()),
(8, 'Abrasives', 'Grinding wheels, sanding belts, polishing compounds', 1, NOW(), NOW()),
(9, 'Hand Tools', 'Wrenches, screwdrivers, pliers, hammers', 1, NOW(), NOW()),
(10, 'Packaging', 'Cardboard boxes, stretch films, bubble wraps', 1, NOW(), NOW());

-- 3. WAREHOUSES
INSERT INTO `warehouses` (`id`, `name`, `description`, `city`, `address`, `postal_code`, `isActive`, `created_at`, `updated_at`) VALUES
(1, 'Main Warehouse Cikarang', 'Central storage for all manufacturing needs', 'Cikarang', 'Kawasan Industri Jababeka Tahap I', '17530', 1, NOW(), NOW()),
(2, 'Raw Material Depo KIIC', 'Storage specifically for heavy raw metals', 'Karawang', 'Kawasan Industri KIIC', '41361', 1, NOW(), NOW()),
(3, 'Precision Tools Room', 'Air conditioned room for precision cutting & measuring tools', 'Cikarang', 'Kawasan Industri Jababeka Tahap I, Building B', '17530', 1, NOW(), NOW());

-- 4. SUPPLIERS
INSERT INTO `suppliers` (`id`, `name`, `city`, `address`, `postal_code`, `isActive`, `created_at`, `updated_at`) VALUES
(1, 'Sandvik Coromant ID', 'Jakarta Selatan', 'Kawasan CBD Kuningan', '12950', 1, NOW(), NOW()),
(2, 'Mitutoyo Indonesia', 'Bekasi', 'Lippo Cikarang', '17550', 1, NOW(), NOW()),
(3, 'PT Krakatau Steel Tbk', 'Cilegon', 'Jl. Industri Estate', '42435', 1, NOW(), NOW()),
(4, 'Fuchs Lubricants', 'Tangerang', 'Kawasan Industri Jatake', '15136', 1, NOW(), NOW()),
(5, 'Bostik Fasteners', 'Surabaya', 'Jl. Rungkut Industri', '60293', 1, NOW(), NOW()),
(6, 'Kennametal Indonesia', 'Jakarta Barat', 'Jl. Daan Mogot Km 15', '11840', 1, NOW(), NOW()),
(7, 'Krisbow Commercial', 'Jakarta Pusat', 'Jl. Gajah Mada No 10', '10130', 1, NOW(), NOW());

-- 5. ITEMS
-- We insert 50 items across different categories to test pagination properly.
INSERT INTO `items` (`id`, `sku`, `item_name`, `item_brand`, `category_id`, `uom`, `begin_stock`, `isActive`, `created_at`, `updated_at`) VALUES
-- Cutting Tools
(1, 'CT-EM-01', 'End Mill Solid Carbide 4 Flute 8mm', 'Sandvik', 1, 'Pcs', 50, 1, NOW(), NOW()),
(2, 'CT-EM-02', 'End Mill Solid Carbide 4 Flute 10mm', 'Sandvik', 1, 'Pcs', 75, 1, NOW(), NOW()),
(3, 'CT-EM-03', 'End Mill Solid Carbide 4 Flute 12mm', 'Sandvik', 1, 'Pcs', 40, 1, NOW(), NOW()),
(4, 'CT-EM-04', 'End Mill Solid Carbide 4 Flute 16mm', 'Kennametal', 1, 'Pcs', 30, 1, NOW(), NOW()),
(5, 'CT-EM-05', 'Ball Nose End Mill 6mm', 'Kennametal', 1, 'Pcs', 25, 1, NOW(), NOW()),
(6, 'CT-IN-01', 'Insert Turning CNMG 120408', 'Sandvik', 1, 'Box', 200, 1, NOW(), NOW()),
(7, 'CT-IN-02', 'Insert Milling APMT 1604PDER', 'Kennametal', 1, 'Box', 150, 1, NOW(), NOW()),
(8, 'CT-DR-01', 'Drill Bit HSS Co 5.0mm', 'Guhring', 1, 'Pcs', 100, 1, NOW(), NOW()),
(9, 'CT-DR-02', 'Drill Bit HSS Co 8.5mm', 'Guhring', 1, 'Pcs', 80, 1, NOW(), NOW()),
(10, 'CT-TP-01', 'Machine Tap M8x1.25 HSS-E', 'Yamawa', 1, 'Pcs', 45, 1, NOW(), NOW()),
-- Measuring Tools
(11, 'MT-CL-01', 'Digital Caliper 150mm / 6 Inch', 'Mitutoyo', 2, 'Pcs', 15, 1, NOW(), NOW()),
(12, 'MT-CL-02', 'Digital Caliper 200mm / 8 Inch', 'Mitutoyo', 2, 'Pcs', 10, 1, NOW(), NOW()),
(13, 'MT-MC-01', 'Outside Micrometer 0-25mm', 'Mitutoyo', 2, 'Pcs', 12, 1, NOW(), NOW()),
(14, 'MT-MC-02', 'Outside Micrometer 25-50mm', 'Mitutoyo', 2, 'Pcs', 8, 1, NOW(), NOW()),
(15, 'MT-DI-01', 'Dial Test Indicator 0.01mm', 'Mitutoyo', 2, 'Pcs', 5, 1, NOW(), NOW()),
(16, 'MT-BG-01', 'Gauge Block Set 47 Pcs Grade 1', 'Mitutoyo', 2, 'Set', 2, 1, NOW(), NOW()),
(17, 'MT-TG-01', 'Thread Plug Gauge M8x1.25', 'OSG', 2, 'Pcs', 4, 1, NOW(), NOW()),
-- Raw Materials
(18, 'RM-AL-01', 'Aluminum Billet 6061 Dia 50mm', 'Local', 3, 'Kg', 500, 1, NOW(), NOW()),
(19, 'RM-AL-02', 'Aluminum Plate 5083 Thk 10mm', 'Local', 3, 'Kg', 300, 1, NOW(), NOW()),
(20, 'RM-SS-01', 'SS304 Round Bar Dia 20mm', 'Krakatau Steel', 3, 'Kg', 800, 1, NOW(), NOW()),
(21, 'RM-SS-02', 'SS316 Plate Thk 5mm', 'Krakatau Steel', 3, 'Kg', 450, 1, NOW(), NOW()),
(22, 'RM-MS-01', 'Mild Steel S45C Round Bar Dia 40mm', 'Krakatau Steel', 3, 'Kg', 1200, 1, NOW(), NOW()),
(23, 'RM-BR-01', 'Brass Hexagonal Bar 15mm', 'Local', 3, 'Kg', 150, 1, NOW(), NOW()),
(24, 'RM-PL-01', 'POM / Delrin Rod Dia 30mm Black', 'Local', 3, 'Kg', 80, 1, NOW(), NOW()),
-- Machine Spare Parts
(25, 'SP-VB-01', 'V-Belt A-40', 'Bando', 4, 'Pcs', 20, 1, NOW(), NOW()),
(26, 'SP-BR-01', 'Spindle Bearing Angular Contact 7008', 'SKF', 4, 'Pcs', 6, 1, NOW(), NOW()),
(27, 'SP-CH-01', 'CNC Chuck Soft Jaw 6 Inch', 'Kitagawa', 4, 'Set', 10, 1, NOW(), NOW()),
(28, 'SP-FL-01', 'Hydraulic Oil Filter Element', 'Parker', 4, 'Pcs', 15, 1, NOW(), NOW()),
(29, 'SP-PM-01', 'Coolant Pump 1/4 HP 3-Phase', 'Grundfos', 4, 'Pcs', 3, 1, NOW(), NOW()),
-- Lubricants & Coolants
(30, 'LC-CF-01', 'Soluble Cutting Fluid 20L Pail', 'Fuchs', 5, 'Pail', 25, 1, NOW(), NOW()),
(31, 'LC-SO-01', 'Slideway Oil ISO VG 68 200L Drum', 'Mobil', 5, 'Drum', 5, 1, NOW(), NOW()),
(32, 'LC-SP-01', 'Spindle Oil VG 10 20L Pail', 'Shell', 5, 'Pail', 10, 1, NOW(), NOW()),
(33, 'LC-GR-01', 'Lithium EP2 Grease 15Kg', 'Fuchs', 5, 'Pail', 8, 1, NOW(), NOW()),
-- Fasteners
(34, 'FS-HB-01', 'Hex Bolt M8x30 SS304', 'Bostik', 6, 'Box', 50, 1, NOW(), NOW()),
(35, 'FS-SH-01', 'Socket Head Cap Screw M6x20 Black', 'Bostik', 6, 'Box', 80, 1, NOW(), NOW()),
(36, 'FS-HN-01', 'Hex Nut M8 SS304', 'Bostik', 6, 'Box', 60, 1, NOW(), NOW()),
(37, 'FS-SW-01', 'Spring Washer M8 SS304', 'Bostik', 6, 'Box', 60, 1, NOW(), NOW()),
(38, 'FS-DP-01', 'Dowel Pin 5x20 Hardened', 'Bostik', 6, 'Box', 30, 1, NOW(), NOW()),
-- Safety Equipment (PPE)
(39, 'SE-GL-01', 'Nitrile Gloves Box (100pcs) Size L', 'Krisbow', 7, 'Box', 40, 1, NOW(), NOW()),
(40, 'SE-GL-02', 'Heavy Duty Leather Welding Gloves', 'Krisbow', 7, 'Pair', 20, 1, NOW(), NOW()),
(41, 'SE-GS-01', 'Safety Glasses Clear Anti-Scratch', '3M', 7, 'Pcs', 100, 1, NOW(), NOW()),
(42, 'SE-EP-01', 'Ear Plugs Corded (Box of 50)', '3M', 7, 'Box', 15, 1, NOW(), NOW()),
(43, 'SE-SH-01', 'Safety Shoes Steel Toe Size 40', 'Cheetah', 7, 'Pair', 5, 1, NOW(), NOW()),
(44, 'SE-SH-02', 'Safety Shoes Steel Toe Size 42', 'Cheetah', 7, 'Pair', 8, 1, NOW(), NOW()),
-- Abrasives
(45, 'AB-GW-01', 'Grinding Wheel 150x20x31.75 WA60K', 'Norton', 8, 'Pcs', 12, 1, NOW(), NOW()),
(46, 'AB-SB-01', 'Sanding Belt 50x1220mm Grit 80', '3M', 8, 'Pcs', 50, 1, NOW(), NOW()),
(47, 'AB-PC-01', 'Diamond Polishing Compound 3 Micron', 'Engis', 8, 'Syringe', 10, 1, NOW(), NOW()),
-- Hand Tools
(48, 'HT-WR-01', 'Combination Wrench Set 8-24mm', 'Tekiro', 9, 'Set', 5, 1, NOW(), NOW()),
(49, 'HT-AW-01', 'Allen Wrench Set Ball Point Metric', 'Bondhus', 9, 'Set', 15, 1, NOW(), NOW()),
(50, 'HT-DH-01', 'Dead Blow Hammer 2 Lbs', 'Krisbow', 9, 'Pcs', 8, 1, NOW(), NOW());

-- 6. ITEM WAREHOUSES
-- Distributing stock. Precision tools to Warehouse 3, Raw Material to 2, Others to 1.
INSERT INTO `item_warehouses` (`item_id`, `warehouse_id`, `current_stock`) VALUES
(1, 3, 50), (2, 3, 75), (3, 3, 40), (4, 3, 30), (5, 3, 25), 
(6, 3, 200), (7, 3, 150), (8, 3, 100), (9, 3, 80), (10, 3, 45),
(11, 3, 15), (12, 3, 10), (13, 3, 12), (14, 3, 8), (15, 3, 5), (16, 3, 2), (17, 3, 4),
(18, 2, 500), (19, 2, 300), (20, 2, 800), (21, 2, 450), (22, 2, 1200), (23, 2, 150), (24, 2, 80),
(25, 1, 20), (26, 1, 6), (27, 1, 10), (28, 1, 15), (29, 1, 3),
(30, 1, 25), (31, 1, 5), (32, 1, 10), (33, 1, 8),
(34, 1, 50), (35, 1, 80), (36, 1, 60), (37, 1, 60), (38, 1, 30),
(39, 1, 40), (40, 1, 20), (41, 1, 100), (42, 1, 15), (43, 1, 5), (44, 1, 8),
(45, 1, 12), (46, 1, 50), (47, 3, 10),
(48, 1, 5), (49, 3, 15), (50, 1, 8);

-- 7. PURCHASE ORDERS
INSERT INTO `purchase_orders` (`id`, `code`, `warehouse_id`, `supplier_id`, `remarks`, `status`, `created_at`, `updated_at`) VALUES
(1, 'PO-20231001-001', 3, 1, 'Urgent order for upcoming CNC project', 'COMPLETED', NOW() - INTERVAL 10 DAY, NOW() - INTERVAL 8 DAY),
(2, 'PO-20231005-002', 2, 3, 'Monthly raw material replenishment', 'PARTIAL_RECEIVED', NOW() - INTERVAL 5 DAY, NOW() - INTERVAL 2 DAY),
(3, 'PO-20231010-003', 1, 4, 'Stock up cutting fluids', 'PROCESSED', NOW() - INTERVAL 2 DAY, NOW() - INTERVAL 1 DAY),
(4, 'PO-20231012-004', 3, 2, 'Replacement of broken measuring tools', 'CREATED', NOW() - INTERVAL 1 DAY, NOW() - INTERVAL 1 DAY),
(5, 'PO-20231015-005', 1, 7, 'Safety equipment for Q4', 'CLOSED', NOW() - INTERVAL 15 DAY, NOW() - INTERVAL 15 DAY);

-- 8. PURCHASE ORDER DETAILS
INSERT INTO `purchase_order_details` (`id`, `purchase_order_id`, `item_id`, `qty`, `outstanding_qty`, `created_at`, `updated_at`) VALUES
-- PO 1 (Completed)
(1, 1, 1, 20, 0, NOW() - INTERVAL 10 DAY, NOW() - INTERVAL 8 DAY),
(2, 1, 6, 50, 0, NOW() - INTERVAL 10 DAY, NOW() - INTERVAL 8 DAY),
-- PO 2 (Partial)
(3, 2, 18, 200, 100, NOW() - INTERVAL 5 DAY, NOW() - INTERVAL 2 DAY),
(4, 2, 22, 500, 500, NOW() - INTERVAL 5 DAY, NOW() - INTERVAL 5 DAY),
-- PO 3 (Processed)
(5, 3, 30, 10, 10, NOW() - INTERVAL 2 DAY, NOW() - INTERVAL 2 DAY),
(6, 3, 31, 2, 2, NOW() - INTERVAL 2 DAY, NOW() - INTERVAL 2 DAY),
-- PO 4 (Created)
(7, 4, 11, 5, 5, NOW() - INTERVAL 1 DAY, NOW() - INTERVAL 1 DAY),
(8, 4, 15, 2, 2, NOW() - INTERVAL 1 DAY, NOW() - INTERVAL 1 DAY),
-- PO 5 (Closed / Cancelled)
(9, 5, 41, 50, 50, NOW() - INTERVAL 15 DAY, NOW() - INTERVAL 15 DAY);

-- 9. RECEIVE ITEMS
INSERT INTO `receive_items` (`id`, `code`, `purchase_code_id`, `remarks`, `receive_date`, `received_by`, `created_at`, `updated_at`) VALUES
(1, 'RCV-20231003-001', 1, 'Received in good condition', NOW() - INTERVAL 8 DAY, 2, NOW() - INTERVAL 8 DAY, NOW() - INTERVAL 8 DAY),
(2, 'RCV-20231008-002', 2, 'Received partial aluminum billet', NOW() - INTERVAL 2 DAY, 3, NOW() - INTERVAL 2 DAY, NOW() - INTERVAL 2 DAY);

-- 10. RECEIVE ITEM DETAILS
INSERT INTO `receive_item_details` (`id`, `receive_id`, `item_id`, `receive_qty`, `order_qty`, `outstanding_qty`, `remarks`, `created_at`, `updated_at`) VALUES
-- RCV 1 for PO 1
(1, 1, 1, 20, 20, 0, 'OK', NOW() - INTERVAL 8 DAY, NOW() - INTERVAL 8 DAY),
(2, 1, 6, 50, 50, 0, 'OK', NOW() - INTERVAL 8 DAY, NOW() - INTERVAL 8 DAY),
-- RCV 2 for PO 2
(3, 2, 18, 100, 200, 100, 'Supplier out of stock for the rest', NOW() - INTERVAL 2 DAY, NOW() - INTERVAL 2 DAY);

-- 11. LOG ITEMS (Stock movements)
INSERT INTO `log_items` (`id`, `item_id`, `warehouse_id`, `qty`, `reason`, `remarks`, `created_at`, `updated_at`) VALUES
(1, 1, 3, 20, 'RECEIVED_ITEM', 'From RCV-20231003-001', NOW() - INTERVAL 8 DAY, NOW() - INTERVAL 8 DAY),
(2, 6, 3, 50, 'RECEIVED_ITEM', 'From RCV-20231003-001', NOW() - INTERVAL 8 DAY, NOW() - INTERVAL 8 DAY),
(3, 18, 2, 100, 'RECEIVED_ITEM', 'From RCV-20231008-002', NOW() - INTERVAL 2 DAY, NOW() - INTERVAL 2 DAY),
(4, 1, 3, -2, 'PENGGUNAAN', 'Used for Job Order #9901', NOW() - INTERVAL 6 DAY, NOW() - INTERVAL 6 DAY),
(5, 6, 3, -10, 'PENGGUNAAN', 'Worn out during milling process', NOW() - INTERVAL 5 DAY, NOW() - INTERVAL 5 DAY),
(6, 11, 3, -1, 'HUMAN_ERROR_MINUS', 'Broken by operator', NOW() - INTERVAL 4 DAY, NOW() - INTERVAL 4 DAY),
(7, 34, 1, -20, 'PENGGUNAAN', 'Maintenance machine A', NOW() - INTERVAL 3 DAY, NOW() - INTERVAL 3 DAY);

-- 12. LOG ACTIVITIES
INSERT INTO `log_activities` (`id`, `user_id`, `subject_id`, `reason`, `module`, `created_at`, `updated_at`) VALUES
(1, 2, 1, 'Create Receive Item', 'RECEIVE', NOW() - INTERVAL 8 DAY, NOW() - INTERVAL 8 DAY),
(2, 3, 2, 'Create Receive Item', 'RECEIVE', NOW() - INTERVAL 2 DAY, NOW() - INTERVAL 2 DAY),
(3, 1, 1, 'Approve PO', 'PURCHASE_ORDER', NOW() - INTERVAL 9 DAY, NOW() - INTERVAL 9 DAY);

