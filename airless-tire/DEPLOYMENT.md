# SophiStudio 部署

来源：https://github.com/redring25/Airless-tire-design-

版本：`b0d40fe99d66fe8c5edc718fa8eaabd2685a6411`

入口：https://sophistudio.com/airless-tire/

使用上游 docs 静态版本：四种二维参数化轮胎花纹、手工重量报价、Excel/PDF 导出和 Fusion 插件下载。三维 CAD、CAD 重量与 STEP 导出需要上游 Python/CadQuery 服务，静态站点不会提供这些功能。报价导出库由固定版本 jsDelivr CDN 加载。

运行文件保持上游原样；SHA-256 与文件大小记录在 deployment-manifest.json。
