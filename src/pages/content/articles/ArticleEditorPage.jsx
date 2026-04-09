import { Button, Form, Input, Space, Typography } from 'antd';

export default function ArticleEditorPage() {
  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Typography.Title level={3}>文章编辑</Typography.Title>
      <Form layout="vertical">
        <Form.Item label="文章标题">
          <Input placeholder="请输入标题" />
        </Form.Item>
        <Form.Item label="摘要">
          <Input.TextArea rows={4} placeholder="输入摘要内容" />
        </Form.Item>
        <Form.Item label="正文">
          <Input.TextArea rows={8} placeholder="这里可以继续接入富文本编辑器" />
        </Form.Item>
        <Button type="primary">保存</Button>
      </Form>
    </Space>
  );
}