import React, { useState, useEffect, useRef } from 'react';
import { Text, FlatList, ActivityIndicator } from 'react-native';
import { Page, Field, Button, s } from './src/ui';
import CourseCard from './src/components/CourseCard';
import { fetchCourses, normalizeSearch } from './src/api/coursesApi';

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const busy = useRef(false);
  async function reload() {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    setError('');
    try {
      setCourses(await fetchCourses());
    } catch (e) {
      setError(
        e.name === 'AbortError'
          ? 'Quá thời gian chờ. Hãy thử lại.'
          : /^(Máy chủ|Dữ liệu)/.test(e.message)
            ? e.message
            : 'Không tải được học liệu. Hãy kiểm tra mạng và thử lại.',
      );
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }
  useEffect(() => {
    reload();
  }, []);
  const keyword = normalizeSearch(query);
  const visible = courses.filter((x) =>
    normalizeSearch(x.title + ' ' + x.body).includes(keyword),
  );
  return (
    <Page label="TH02   /   REST API" title="Thư viện học liệu">
      <Field
        clearButtonMode="while-editing"
        placeholder="Tìm bài đọc, có dấu hoặc không dấu"
        value={query}
        onChangeText={setQuery}
      />
      <Button
        text={loading ? 'Đang tải…' : error ? 'Thử lại' : 'Tải lại'}
        disabled={loading}
        onPress={reload}
      />
      {loading ? (
        <ActivityIndicator size="large" color="#6D448A" />
      ) : error ? (
        <Text style={s.error}>{error}</Text>
      ) : (
        <>
          <Text style={s.tag}>
            {visible.length} / {courses.length} BÀI ĐỌC
          </Text>
          <FlatList
            data={visible}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            keyExtractor={(x) => String(x.id)}
            renderItem={({ item }) => <CourseCard item={item} />}
            ListEmptyComponent={
              <Text style={s.body}>
                {courses.length ? 'Không có kết quả' : 'Chưa có học liệu'}
              </Text>
            }
          />
        </>
      )}
    </Page>
  );
}
