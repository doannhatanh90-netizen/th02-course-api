const topics = [
  'Lập trình máy tính',
  'Ngôn ngữ lập trình',
  'JavaScript',
  'Lập trình hướng đối tượng',
  'Thuật toán',
  'Cấu trúc dữ liệu',
  'Cơ sở dữ liệu',
  'SQLite',
  'SQL',
  'Giao diện người dùng',
  'Ứng dụng di động',
  'Hệ điều hành',
  'Mạng máy tính',
  'Máy chủ',
  'Phần mềm',
  'Trình duyệt web',
  'Trang web',
  'Điện toán đám mây',
  'Trí tuệ nhân tạo',
  'Học máy',
];
const source = 'https://vi.wikipedia.org';
const url =
  source +
  '/w/api.php?action=query&format=json&formatversion=2&prop=extracts&exintro=1&explaintext=1&exchars=360&exlimit=20&redirects=1&titles=' +
  encodeURIComponent(topics.join('|'));

export function normalizeSearch(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}
async function readJson(address) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(address, {
      signal: controller.signal,
      headers: {
        'Cache-Control': 'no-cache',
        'Api-User-Agent':
          'ThuVienHocLieu/1.0 (https://tranngocminh.github.io/UsingthePLAI/PLAI.html)',
      },
    });
    if (!response.ok)
      throw new Error('Máy chủ trả lỗi HTTP ' + response.status);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
function clean(text) {
  return text
    .replace(/\s*\([^()]*\)/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s+,/g, ',')
    .replace(/, là /g, ' là ')
    .trim();
}
export async function fetchCourses() {
  const result = await readJson(url);
  const pages = result?.query?.pages;
  if (!Array.isArray(pages)) throw new Error('Dữ liệu trả về sai định dạng.');
  const rows = pages
    .filter(
      (p) =>
        Number.isInteger(p?.pageid) &&
        typeof p.title === 'string' &&
        typeof p.extract === 'string' &&
        p.extract.trim(),
    )
    .map((p) => ({
      id: p.pageid,
      title: p.title,
      body: clean(p.extract.match(/^.*?\.(?=\s|$)/)?.[0] || p.extract),
      link: source + '/wiki/' + encodeURIComponent(p.title.replace(/ /g, '_')),
    }));
  if (pages.length && !rows.length)
    throw new Error('Dữ liệu không có bài đọc hợp lệ.');
  const order = topics.map(
    (t) => result.query.redirects?.find((r) => r.from === t)?.to || t,
  );
  return rows.sort((a, b) => order.indexOf(a.title) - order.indexOf(b.title));
}
export async function fetchSummary(title) {
  const data = await readJson(
    source +
      '/api/rest_v1/page/summary/' +
      encodeURIComponent(title.replace(/ /g, '_')),
  );
  if (typeof data?.extract !== 'string' || !data.extract.trim())
    throw new Error('Dữ liệu bài đọc không hợp lệ.');
  return clean(data.extract);
}
