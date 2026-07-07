# ai0706-system-a

最小 System A 应用，用于给 `ai0706` 这个 V3 异常运单审批系统提供上游联调接口。

## 本地启动

```bash
npm install
npm run dev
```

默认地址：

- 首页：`http://localhost:3001`
- 健康检查：`http://localhost:3001/api/health`

## 环境变量

- `PORT=3001`
- `SYSTEM_A_API_TOKEN=replace-with-system-a-token`

## 开放接口

- `GET /api/v1/waybills/:waybillNo`
- `GET /api/v1/waybills?keyword=&page=&per_page=`
- `GET /api/v1/skus/:skuCode/ownership?waybillNo=`
- `POST /api/v1/waybills/:waybillNo/exception-marker`
