import navigationRoutes from "../../routes/navigationRoutes"

export const SETTINGS_SCREEN_DATA = [
  { "text": "My Profile", "icon": "account-circle-outline", "route": navigationRoutes.profileScreen },
  // { "text": "Manage Units", "icon": "weight-kilogram", "route": navigationRoutes.manageUnitsScreen },
  { "text": "Manage Categories", "icon": "view-dashboard-edit-outline", "route": navigationRoutes.manageCategoriesScreen },
  // { "text": "Inventory", "icon": "archive-outline", "route": navigationRoutes.inventoryScreen },
  { "text": "Manage Products", "icon": "circle-edit-outline", "route": navigationRoutes.manageProductsScreen },
  { "text": "Stock In", "icon": "circle-edit-outline", "route": navigationRoutes.stockInScreen },
  { "text": "Stock Out", "icon": "circle-edit-outline", "route": navigationRoutes.stockOutScreen },

  { "text": "Settings Master", "icon": "cog-sync-outline", "route": navigationRoutes.settingsMasterScreen },
  // { "text": "Logo Upload", "icon": "alien-outline", "route": navigationRoutes.logoUploadScreen },
  { "text": "UPI Generate", "icon": "bank-transfer", "route": navigationRoutes.upiGenerateScreen },
  { "text": "Printer Connect", "icon": "printer", "route": navigationRoutes.printMain },
  // { "text": "Stock Open", "icon": "database", "route": navigationRoutes.StockOpenScreen },
  // { "text": "Transfer Products", "icon": "circle-edit-outline", "route": navigationRoutes.productTransferScreen }
]

export const SETTINGS_SCREEN_DATA_INV_OFF = [
  { "text": "My Profile", "icon": "account-circle-outline", "route": navigationRoutes.profileScreen },
  // { "text": "Manage Units", "icon": "weight-kilogram", "route": navigationRoutes.manageUnitsScreen },
  { "text": "Manage Products", "icon": "circle-edit-outline", "route": navigationRoutes.manageProductsScreen },
  { "text": "Manage Categories", "icon": "view-dashboard-edit-outline", "route": navigationRoutes.manageCategoriesScreen },
  { "text": "Settings Master", "icon": "cog-sync-outline", "route": navigationRoutes.settingsMasterScreen },
  // { "text": "Logo Upload", "icon": "alien-outline", "route": navigationRoutes.logoUploadScreen },
  { "text": "UPI Generate", "icon": "bank-transfer", "route": navigationRoutes.upiGenerateScreen },
  { "text": "Printer Connect", "icon": "printer", "route": navigationRoutes.printMain },
  // { "text": "Stock Open", "icon": "database", "route": navigationRoutes.StockOpenScreen },
  // { "text": "Transfer Products", "icon": "circle-edit-outline", "route": navigationRoutes.productTransferScreen }
]
