import React, { useState } from 'react';
import { View, Text, Linking, Alert, Pressable } from 'react-native';
import { fetchSummary } from '../api/coursesApi';
import { s } from '../ui';
export default function CourseCard({ item }) {
  const [more, setMore] = useState('');
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  async function toggle() {
    if (busy) return;
    if (more) {
      setOpen(!open);
      return;
    }
    setBusy(true);
    setFailed(false);
    try {
      setMore(await fetchSummary(item.title));
      setOpen(true);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  function visit(address) {
    Linking.openURL(address).catch(() =>
      Alert.alert(
        'Không mở được trang',
        'Hãy kiểm tra trình duyệt và kết nối mạng.',
      ),
    );
  }
  return (
    <View style={s.card}>
      <Text style={s.heading}>{item.title}</Text>
      <Text selectable style={s.body}>
        {open ? more : item.body}
      </Text>
      {failed && <Text style={s.error}>Chưa tải được phần đọc thêm.</Text>}
      <Pressable
        accessibilityRole="button"
        disabled={busy}
        onPress={toggle}
        style={{ paddingVertical: 10 }}
      >
        <Text style={{ color: '#6D448A', fontWeight: '700', fontSize: 16 }}>
          {busy
            ? 'Đang tải…'
            : failed
              ? 'Thử lại'
              : open
                ? 'Thu gọn ↑'
                : 'Đọc thêm ↓'}
        </Text>
      </Pressable>
      <View style={s.row}>
        <Text
          accessibilityRole="link"
          onPress={() => visit(item.link)}
          style={{ color: '#515975', textDecorationLine: 'underline' }}
        >
          Wikipedia tiếng Việt ↗
        </Text>
        <Text
          accessibilityRole="link"
          onPress={() =>
            visit('https://creativecommons.org/licenses/by-sa/4.0/deed.vi')
          }
          style={{ color: '#515975' }}
        >
          Lược trích · CC BY-SA 4.0
        </Text>
      </View>
    </View>
  );
}
