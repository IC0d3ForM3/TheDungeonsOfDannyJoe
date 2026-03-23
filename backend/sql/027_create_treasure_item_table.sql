-- Linking table to associate items with treasures
CREATE TABLE treasure_item (
    id SERIAL PRIMARY KEY,
    treasureGuid UUID NOT NULL, -- guid of the treasure
    itemGuid UUID NOT NULL, -- guid of the item
    quantity INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT fk_treasureGuid FOREIGN KEY (treasureGuid) REFERENCES treasure(guid),
    CONSTRAINT fk_itemGuid FOREIGN KEY (itemGuid) REFERENCES item(guid)
);
