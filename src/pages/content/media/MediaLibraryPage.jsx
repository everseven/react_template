import { Card, Col, Row, Typography } from 'antd';

const media = ['活动主视觉', '首页 Banner', '品牌头像', '短视频封面'];

export default function MediaLibraryPage() {
  return (
    <>
      <Typography.Title level={3}>媒体资源</Typography.Title>
      <Row gutter={[16, 16]}>
        {media.map((item) => (
          <Col key={item} xs={24} md={12} xl={6}>
            <Card hoverable>
              <div className="media-placeholder" />
              <Typography.Text>{item}</Typography.Text>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
}