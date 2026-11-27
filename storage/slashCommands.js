/*
SUB_COMMAND - 1
SUB_COMMAND_GROUP - 2
STRING - 3
INTEGER - 4
BOOLEAN - 5
USER - 6
CHANNEL - 7
ROLE - 8
MENTIONABLE - 9
NUMBER - 10
ATTACHMENT - 11
*/
module.exports = {
  register: true,
  deleteSlashes: ['1272095323275132990'],
  slashes: [
    {
      name: 'scan',
      type: 1,
      description: 'Scan Roblox gamepass links and show prices',
      options: [
        { name: 'links', type: 3, description: 'Gamepass links (separate with spaces)', required: true },
      ]
    },
    {
      name: 'nct',
      type: 1,
      description: 'Total of gamepass prices (not covered tax)',
      options: [
        { name: 'links', type: 3, description: 'Gamepass links (separate with spaces)', required: true },
      ]
    },
    {
      name: 'ct',
      type: 1,
      description: 'Total of gamepass prices after tax (covered tax)',
      options: [
        { name: 'links', type: 3, description: 'Gamepass links (separate with spaces)', required: true },
      ]
    },
    {
      name: 'max',
      type: 1,
      description: 'Pick the gamepasses whose total gets closest to a maximum amount',
      options: [
        { name: 'amount', type: 4, description: 'Maximum total amount', required: true, min_value: 0 },
        { name: 'links', type: 3, description: 'Gamepass links (separate with spaces)', required: true },
      ]
    },
    {
      name: 'invite',
      type: 1,
      description: 'Get the bot invite link',
    },
    // Message context menus (right-click a message > Apps). Discord still
    // sends the target message's content for these without the Message Content intent.
    { name: 'Scan Gamepasses', type: 3 },
    { name: 'Gamepass NCT Total', type: 3 },
    { name: 'Gamepass CT Total', type: 3 },
    {
      name: 'eligible',
      type: 1,
      description: 'Check group payout eligibility',
      options: [
        { name: 'username', type: 3, description: 'Roblox username', required: true },
      ]
    },
    {
      name: 'register_group',
      type: 1,
      description: 'Register a Roblox group for a scanner whitelist',
      options: [
        {
          name: 'group',
          description: 'Roblox Group ID or Link',
          type: 3,
          required: true
        },
        {
          name: 'server_id',
          description: 'Discord Server ID',
          type: 3,
          required: true
        }
      ]
    },
    {
      name: 'unregister_group',
      type: 1,
      description: 'Unregister a Roblox group from a scanner whitelist',
      options: [
        {
          name: 'group_id',
          description: 'Roblox Group ID to remove',
          type: 3,
          required: true
        },
        {
          name: 'server_id',
          description: 'Discord Server ID',
          type: 3,
          required: true
        }
      ]
    },
    /*
    {
      "name": "giveperms",
      "type": 1,
      "description": "ASSISTANT - Allow a role to use bot commands for a specific user on a server",
      "options": [
        {
          "name": "role",
          "description": "Role to grant permission to",
          "type": 8,
          "required": true
        },
      ]
    },
    {
      "name": "removeperms",
      "type": 1,
      "description": "ASSISTANT - Deny a role from using bot commands for a specific user on a server",
      "options": [
        {
          "name": "role",
          "description": "Role to remove from the whitelist",
          "type": 8,
          "required": true
        },
      ]
    },
    {
      "name": "whitelist",
      "type": 1,
      "description": "ASSISTANT - Create or update a user whitelist/subscription",
      "options": [
        {
          "name": "user",
          "description": "Discord user to whitelist",
          "type": 6,
          "required": true
        },
        {
          "name": "type",
          "description": "Whitelist type",
          "type": 3,
          "choices": [
            {
              name: 'Gamepass Scanner',
              value: 'scanner'
            },
            {
              name: 'Backup Bot',
              value: 'backup'
            },
            {
              name: 'Nitro Checker',
              value: 'checker'
            },
          ],
          "required": true
        },
        {
          "name": "expiration_days",
          "description": "Expiration days",
          "type": 4,
          "required": true
        },
        {
          "name": "server_id",
          "description": "Server ID the whitelist applies to",
          "type": 3,
          "required": true
        },
      ]
    },
    {
      "name": "renew",
      "type": 1,
      "description": "ASSISTANT - Renew a user whitelist/subscription for more days (by user_id, server_id, type)",
      "options": [
        {
          "name": "user_id",
          "description": "User ID of the whitelist entry to renew",
          "type": 3,
          "required": true
        },
        {
          "name": "server_id",
          "description": "Server ID of the whitelist entry",
          "type": 3,
          "required": true
        },
        {
          "name": "days",
          "description": "Number of days to add",
          "type": 4,
          "required": true
        },
        {
          "name": "type",
          "description": "Whitelist type (must match the entry's type)",
          "type": 3,
          "required": true
        }
      ]
    },
    {
      "name": "remove",
      "type": 1,
      "description": "ASSISTANT - Remove a user whitelist/subscription by user_id and type",
      "options": [
        {
          "name": "user_id",
          "description": "User ID of the whitelist entry to remove",
          "type": 3,
          "required": true
        },
        {
          "name": "type",
          "description": "Whitelist type to remove (e.g. scanner, perms)",
          "type": 3,
          "required": true
        }
      ]
    },
    {
      "name": "getlink",
      "type": 1,
      "description": "ASSISTANT - Find gamepass link",
      "options": [
        {
          "name": 'username',
          "description": 'Roblox username',
          "type": 3,
          "required": true,
        },
        {
          "name": 'ct',
          "description": 'Covered rax price',
          "type": 10,
          "required": false,
        },
        {
          "name": 'nct',
          "description": 'Not covered tax price',
          "type": 10,
          "required": false,
        },
      ]
    },*/
  ],
};
