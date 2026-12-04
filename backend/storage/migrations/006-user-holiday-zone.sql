
ALTER TABLE user
ADD COLUMN holiday_zone TEXT NOT NULL DEFAULT 'metropole'
CHECK (
    holiday_zone IN (
        'metropole',
        'alsace-moselle',
        'guadeloupe',
        'guyane',
        'la-reunion',
        'martinique',
        'mayotte',
        'nouvelle-caledonie',
        'polynesie-francaise',
        'saint-barthelemy',
        'saint-martin',
        'saint-pierre-et-miquelon',
        'wallis-et-futuna'
    )
);
