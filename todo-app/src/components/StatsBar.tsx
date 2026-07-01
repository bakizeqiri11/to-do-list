import React from 'react';
import { Statistic, Row, Col, Card } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, FireOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const StatsBar: React.FC = () => {

  return (
    <Row gutter={12} style={{ marginBottom: 20 }}>
      <Col span={8}>
        <Card size="small" bordered style={{ textAlign: 'center' }}>
          {/* <Statistic
            title="Total"
            value={total}
            prefix={<ClockCircleOutlined style={{ color: '#1677ff' }} />}
            valueStyle={{ color: '#1677ff', fontSize: 22 }}
          /> */}
        </Card>
      </Col>
      <Col span={8}>
        <Card size="small" bordered style={{ textAlign: 'center' }}>
          {/* <Statistic
            title="Completed"
            value={completed}
            prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
            valueStyle={{ color: '#52c41a', fontSize: 22 }}
          /> */}
        </Card>
      </Col>
      <Col span={8}>
        <Card size="small" bordered style={{ textAlign: 'center' }}>
          {/* <Statistic
            title="Overdue"
            value={overdue}
            prefix={<FireOutlined style={{ color: overdue > 0 ? '#ff4d4f' : '#bbb' }} />}
            valueStyle={{ color: overdue > 0 ? '#ff4d4f' : '#bbb', fontSize: 22 }}
          /> */}
        </Card>
      </Col>
    </Row>
  );
};

export default StatsBar;
