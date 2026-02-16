
import React, { useState } from 'react';
import { Table, Tag, Space, Input, Button, Badge } from 'antd';
import { SearchOutlined, FilterOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { UserData } from '../types';

const data: UserData[] = Array.from({ length: 50 }).map((_, i) => ({
  key: `${i}`,
  name: i % 2 === 0 ? `John Doe ${i}` : `Jane Smith ${i}`,
  age: 20 + (i % 30),
  address: `New York No. ${i} Lake Park`,
  tags: i % 3 === 0 ? ['nice', 'developer'] : ['loser'],
  status: i % 4 === 0 ? 'active' : i % 4 === 1 ? 'pending' : 'suspended',
  lastActive: `2024-03-${10 + (i % 20)}`,
}));

const DataTable: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState(data);

  const handleSearch = (value: string) => {
    setSearchText(value);
    const filtered = data.filter(item => 
      item.name.toLowerCase().includes(value.toLowerCase()) ||
      item.address.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredData(filtered);
  };

  const columns: ColumnsType<UserData> = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (text) => <span className="font-semibold text-indigo-600">{text}</span>,
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
      sorter: (a, b) => a.age - b.age,
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
      responsive: ['md'],
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      filters: [
        { text: 'Active', value: 'active' },
        { text: 'Pending', value: 'pending' },
        { text: 'Suspended', value: 'suspended' },
      ],
      onFilter: (value, record) => record.status === value,
      render: (status: string) => {
        const color = status === 'active' ? 'green' : status === 'pending' ? 'gold' : 'volcano';
        return (
          <Badge status={status === 'active' ? 'success' : status === 'pending' ? 'processing' : 'error'} text={status.toUpperCase()} />
        );
      },
    },
    {
      title: 'Tags',
      key: 'tags',
      dataIndex: 'tags',
      render: (tags: string[]) => (
        <>
          {tags.map((tag) => {
            let color = tag.length > 5 ? 'geekblue' : 'green';
            if (tag === 'loser') {
              color = 'volcano';
            }
            return (
              <Tag color={color} key={tag}>
                {tag.toUpperCase()}
              </Tag>
            );
          })}
        </>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">Edit</button>
          <button className="text-red-600 hover:text-red-800 text-sm font-medium">Delete</button>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">User Management</h2>
          <p className="text-slate-500">Manage your application users and their permissions.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Input 
            placeholder="Search users..." 
            prefix={<SearchOutlined className="text-slate-400" />} 
            className="rounded-lg border-slate-200"
            value={searchText}
            onChange={(e) => handleSearch(e.target.value)}
          />
          <Button type="primary" className="bg-indigo-600 rounded-lg h-auto py-2">
            Add User
          </Button>
        </div>
      </div>

      <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm bg-white">
        <Table 
          columns={columns} 
          dataSource={filteredData} 
          pagination={{ pageSize: 10, showSizeChanger: true }}
          className="ant-custom-table"
        />
      </div>
      
      <style>{`
        .ant-custom-table .ant-table-thead > tr > th {
          background-color: #f8fafc;
          color: #64748b;
          font-weight: 600;
          border-bottom: 1px solid #f1f5f9;
        }
        .ant-custom-table .ant-table-tbody > tr > td {
          border-bottom: 1px solid #f1f5f9;
        }
        .ant-custom-table .ant-table-row:hover > td {
          background-color: #f1f5f9 !important;
        }
      `}</style>
    </div>
  );
};

export default DataTable;
