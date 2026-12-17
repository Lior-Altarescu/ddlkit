CREATE TABLE documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    metadata JSON NOT NULL,
    path_sha CHAR(64) GENERATED ALWAYS AS (
        SHA2(LOWER(metadata ->> '$.path'), 256)
    ) VIRTUAL,
    INDEX idx_path_sha (path_sha)
);
