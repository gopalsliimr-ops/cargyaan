-- Vehicles seed: top 10 brands, popular models
-- Columns: brand, model, variant, body_type, fuel_type, transmission, price_ex_showroom, rto_charges, insurance_first_year, misc_charges, engine_cc, power_bhp, mileage_kmpl, seating_capacity, is_popular
insert into vehicles (brand, model, variant, body_type, fuel_type, transmission, price_ex_showroom, rto_charges, insurance_first_year, misc_charges, engine_cc, power_bhp, mileage_kmpl, seating_capacity, is_popular) values
-- Maruti Suzuki
('Maruti', 'Swift', 'LXi', 'hatchback', 'petrol', 'manual', 649000, 35000, 18000, 10000, 1197, 89, 23.76, 5, true),
('Maruti', 'Swift', 'ZXi+', 'hatchback', 'petrol', 'automatic', 869000, 48000, 22000, 10000, 1197, 89, 22.56, 5, false),
('Maruti', 'Brezza', 'VXi', 'suv', 'petrol', 'manual', 834000, 47000, 21000, 10000, 1462, 103, 19.89, 5, true),
('Maruti', 'Brezza', 'ZXi+ AT', 'suv', 'petrol', 'automatic', 1394000, 112000, 38000, 10000, 1462, 103, 18.96, 5, false),
('Maruti', 'Baleno', 'Delta', 'hatchback', 'petrol', 'manual', 689000, 38000, 18000, 10000, 1197, 89, 22.94, 5, false),
('Maruti', 'Baleno', 'Alpha AT', 'hatchback', 'petrol', 'automatic', 989000, 55000, 25000, 10000, 1197, 89, 22.94, 5, false),
-- Hyundai
('Hyundai', 'Creta', 'E', 'suv', 'petrol', 'manual', 1100000, 89000, 30000, 12000, 1497, 115, 16.8, 5, true),
('Hyundai', 'Creta', 'SX(O) DCT', 'suv', 'petrol', 'automatic', 2015000, 201000, 55000, 12000, 1497, 160, 18.4, 5, false),
('Hyundai', 'i20', 'Magna', 'hatchback', 'petrol', 'manual', 704000, 39000, 18500, 10000, 1197, 83, 20.35, 5, false),
('Hyundai', 'Venue', 'S', 'suv', 'petrol', 'manual', 794000, 44000, 20000, 10000, 1197, 83, 18.15, 5, true),
-- Tata
('Tata', 'Nexon', 'Smart', 'suv', 'petrol', 'manual', 810000, 45000, 20000, 10000, 1199, 120, 17.4, 5, true),
('Tata', 'Nexon', 'Creative+ AMT', 'suv', 'petrol', 'automatic', 1560000, 145000, 42000, 12000, 1199, 120, 17.4, 5, false),
('Tata', 'Punch', 'Pure', 'suv', 'petrol', 'manual', 613000, 33000, 16000, 10000, 1199, 86, 18.8, 5, true),
('Tata', 'Punch', 'Accomplished+', 'suv', 'petrol', 'automatic', 1020000, 82000, 27000, 10000, 1199, 86, 18.8, 5, false),
('Tata', 'Harrier', 'Smart', 'suv', 'diesel', 'manual', 1549000, 153000, 42000, 12000, 1956, 170, 16.8, 5, false),
-- Mahindra
('Mahindra', 'XUV700', 'MX Petrol', 'suv', 'petrol', 'manual', 1399000, 112000, 37000, 12000, 1997, 200, 15.1, 7, true),
('Mahindra', 'XUV700', 'AX7 L AT', 'suv', 'diesel', 'automatic', 2690000, 269000, 72000, 15000, 2184, 185, 16.0, 7, false),
('Mahindra', 'Scorpio-N', 'Z2', 'suv', 'petrol', 'manual', 1399000, 112000, 37000, 12000, 1997, 200, 15.2, 7, true),
('Mahindra', '3XO', 'MX1', 'suv', 'petrol', 'manual', 799000, 44000, 20000, 10000, 1197, 110, 18.89, 5, false),
-- Kia
('Kia', 'Sonet', 'HTE', 'suv', 'petrol', 'manual', 799000, 44000, 21000, 10000, 1197, 83, 18.4, 5, false),
('Kia', 'Sonet', 'GTX+ DCT', 'suv', 'petrol', 'automatic', 1619000, 148000, 44000, 12000, 998, 120, 18.3, 5, false),
('Kia', 'Seltos', 'EX', 'suv', 'petrol', 'manual', 1100000, 89000, 30000, 12000, 1497, 115, 16.5, 5, true),
-- Toyota
('Toyota', 'Urban Cruiser Hyryder', 'E', 'suv', 'petrol', 'manual', 1098000, 88000, 30000, 12000, 1462, 103, 20.5, 5, true),
('Toyota', 'Innova Crysta', 'GX 8 STR', 'mpv', 'diesel', 'manual', 1999000, 198000, 54000, 15000, 2393, 150, 15.1, 8, false),
-- Honda
('Honda', 'City', 'V', 'sedan', 'petrol', 'manual', 1169000, 94000, 31000, 12000, 1498, 121, 17.8, 5, false),
('Honda', 'Elevate', 'S', 'suv', 'petrol', 'manual', 1100000, 89000, 30000, 12000, 1498, 121, 15.3, 5, false),
-- MG
('MG', 'Hector', 'Style', 'suv', 'petrol', 'manual', 1399000, 112000, 37000, 12000, 1451, 143, 15.0, 5, false),
('MG', 'Astor', 'Style', 'suv', 'petrol', 'manual', 999000, 55000, 26000, 10000, 1349, 100, 15.8, 5, false),
-- Volkswagen
('Volkswagen', 'Taigun', 'Comfortline 1.0', 'suv', 'petrol', 'automatic', 1299000, 104000, 35000, 12000, 999, 115, 17.6, 5, false),
-- Skoda
('Skoda', 'Kushaq', 'Active', 'suv', 'petrol', 'manual', 1129000, 90000, 30000, 12000, 999, 115, 17.1, 5, false);

-- Dealers seed: Pune launch — one active dealer per brand
insert into dealers (name, brand, city, address, phone, email, is_active) values
('Navnit Hyundai Baner', 'Hyundai', 'Pune', 'Plot 1, Baner Road, Pune 411045', '9800000001', 'navnit.hyundai@cargyaan.in', true),
('Popular Maruti Shivajinagar', 'Maruti', 'Pune', 'FC Road, Shivajinagar, Pune 411005', '9800000002', 'popular.maruti@cargyaan.in', true),
('Landmark Tata Kothrud', 'Tata', 'Pune', 'Karve Road, Kothrud, Pune 411038', '9800000003', 'landmark.tata@cargyaan.in', true),
('KHT Kia Wakad', 'Kia', 'Pune', 'Wakad Phata, Pune 411057', '9800000004', 'kht.kia@cargyaan.in', true),
('Mahindra First Choice Viman Nagar', 'Mahindra', 'Pune', 'Viman Nagar, Pune 411014', '9800000005', 'mfc.mahindra@cargyaan.in', true),
('Sai Toyota Hadapsar', 'Toyota', 'Pune', 'Hadapsar, Pune 411028', '9800000006', 'sai.toyota@cargyaan.in', true),
('Garve Honda Pimpri', 'Honda', 'Pune', 'Pimpri, Pune 411018', '9800000007', 'garve.honda@cargyaan.in', true),
('MG Motors Pune Baner', 'MG', 'Pune', 'Baner, Pune 411045', '9800000008', 'mg.baner@cargyaan.in', true),
('Mahavir Volkswagen Pune', 'Volkswagen', 'Pune', 'Nagar Road, Pune 411014', '9800000009', 'mahavir.vw@cargyaan.in', true),
('Skoda Autocraft Pune', 'Skoda', 'Pune', 'Kharadi, Pune 411014', '9800000010', 'autocraft.skoda@cargyaan.in', true);
