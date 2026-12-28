let body = $response.body;
try {
  const obj = JSON.parse(body);
  if (
    obj &&
    obj.code === 0 &&
    obj.result &&
    obj.result.table &&
    Array.isArray(obj.result.table.Floors) &&
    obj.result.table.Floors.length === 0
  ) {
    obj.result.table.FloorNumber = 1;
    obj.result.table.Floors = [
      {
        ID: 1,
        Areas: [{ ID: 255, Name: "全屋" }]
      }
    ];
    body = JSON.stringify(obj);
  }
} catch (e) {}
$done({ body });
