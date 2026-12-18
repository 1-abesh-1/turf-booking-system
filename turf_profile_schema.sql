
USE futsal_booking_db;

-- Turf information
CREATE TABLE IF NOT EXISTS turf (
    TurfID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Location VARCHAR(255),
    Surface_type VARCHAR(50),
    Hourly_rate DECIMAL(10,2),
    ManagerID INT
);

-- Sports available at each turf
CREATE TABLE IF NOT EXISTS turf_sport_type (
    TurfID INT NOT NULL,
    Sport_type VARCHAR(50) NOT NULL,
    PRIMARY KEY (TurfID, Sport_type),
    FOREIGN KEY (TurfID) REFERENCES turf(TurfID)
);

-- Operating hours for each turf
CREATE TABLE IF NOT EXISTS turf_operating_hours (
    TurfID INT NOT NULL,
    Day VARCHAR(15) NOT NULL,
    Open_time TIME NOT NULL,
    Close_time TIME NOT NULL,
    PRIMARY KEY (TurfID, Day),
    FOREIGN KEY (TurfID) REFERENCES turf(TurfID)
);
