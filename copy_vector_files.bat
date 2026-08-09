@echo off
copy /y "C:\Users\abhic\OneDrive\Development\1goli ecommerce gemini\pgvector_src\vector.dll" "C:\Program Files\PostgreSQL\18\lib\vector.dll" >> "C:\Users\abhic\OneDrive\Development\1goli ecommerce gemini\copy_log.txt" 2>&1
copy /y "C:\Users\abhic\OneDrive\Development\1goli ecommerce gemini\pgvector_src\vector.control" "C:\Program Files\PostgreSQL\18\share\extension\vector.control" >> "C:\Users\abhic\OneDrive\Development\1goli ecommerce gemini\copy_log.txt" 2>&1
copy /y "C:\Users\abhic\OneDrive\Development\1goli ecommerce gemini\pgvector_src\sql\vector--*.sql" "C:\Program Files\PostgreSQL\18\share\extension\" >> "C:\Users\abhic\OneDrive\Development\1goli ecommerce gemini\copy_log.txt" 2>&1
echo DONE >> "C:\Users\abhic\OneDrive\Development\1goli ecommerce gemini\copy_log.txt"
