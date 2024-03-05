BEGIN
-- Pass 0 zero to get all courts and all users
-- CALL `GetBookingDetails`(0, NULL, NULL,0); all records
-- CALL `GetBookingDetails`(0, '2023-08-15', '2023-08-15',0); all courts within specified dates
-- CALL `GetBookingDetails`(0, '2023-08-16', NULL,0)
-- CALL `GetBookingDetails`(0, NULL, '2023-08-16',0)

SELECT BK.booking_date, CONCAT(usr.first_name,' ',usr.last_name) as user_name, crt.court_name, BK.start_time, BK.end_time, TIMEDIFF(BK.end_time, BK.start_time) as duration, BK.payment_id, BK.description, pmt.net_total, pmt.other_charges, pmt.payment_mode, pmt.payment_status, pmt.booking_status, pmt.trans_id, pmt.merchant_trans_id FROM bookings BK
INNER JOIN courts crt on crt.id = BK.court_id
INNER JOIN users usr on usr.id = BK.user_id
INNER JOIN payments pmt on pmt.id = BK.payment_id
where 
    CASE WHEN  CourtID > 0
        THEN BK.court_id = CourtID
        ELSE TRUE  END
    AND
    CASE WHEN  UserID > 0
        THEN BK.user_id = UserID
        ELSE TRUE  END
    AND
     ((BK.booking_date >= DateFrom OR DateFrom IS NULL) AND (BK.booking_date <= DateTo OR DateTo IS NULL));
END




BEGIN
-- Pass 0 zero to get all courts and all users
-- CALL `GetBookingDetails`(0, NULL, NULL,0); all records
-- CALL `GetBookingDetails`(0, '2023-08-15', '2023-08-15',0); all courts within specified dates
-- CALL `GetBookingDetails`(0, '2023-08-16', NULL,0)
-- CALL `GetBookingDetails`(0, NULL, '2023-08-16',0)

SELECT BK.booking_date, CONCAT(usr.first_name,' ',usr.last_name) as user_name, crt.court_name, BK.start_time, BK.end_time, TIMEDIFF(BK.end_time, BK.start_time) as duration, BK.payment_id, BK.description FROM bookings BK
INNER JOIN courts crt on crt.id = BK.court_id
INNER JOIN users usr on usr.id = BK.user_id
where 
    CASE WHEN  CourtID > 0
        THEN BK.court_id = CourtID
        ELSE TRUE  END
    AND
    CASE WHEN  UserID > 0
        THEN BK.user_id = UserID
        ELSE TRUE  END
    AND 
     ((BK.booking_date >= DateFrom OR DateFrom IS NULL) AND (BK.booking_date <= DateTo OR DateTo IS NULL));
END