import React, { useState } from 'react'
import bg from "@/assets/bg.jpg"
import lgbg from "@/assets/lgbg.jpg"
import "./index.scss"
import logo from "@/assets/logo.png"
import type { FormProps } from 'antd';
import { Button, Checkbox, Form, Input } from 'antd';
import { login } from '@/api/user'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setToken } from '@/store/login/authSlice'

type FieldType = {
    username?: string;
    password?: string;
    remember?: string;
  };

export default function Login() {
  const [form] = Form.useForm();
  const [loading,setLoading]=useState<boolean>(false)
  const dispatch=useDispatch()
  const navigate=useNavigate()

  const handleLogin = ()=> {
    form.validateFields().then(async (res) => {
      console.log("res",res)
      setLoading(true)
      const {data:{token,username}}=await login(res);
      setLoading(false)
      dispatch(setToken(token))
      sessionStorage.setItem("username",username)
    })
  }

  return (
    <div className='login' style={{backgroundImage: `url(${bg})`}}>
        <div className="lgbg" style={{ backgroundImage: `url(${lgbg})` }}>
            <div className="part">
                <div className="title">
                        <div className="logo">
                            <img src={logo} width={80} />
                        </div>
                        <h1>朋远智慧园区管理平台</h1>
                        <Form
                            labelCol={{ span: 5 }}
                            wrapperCol={{ span: 19 }}
                            validateTrigger="onBlur"
                            form={form}
                        >
                            <Form.Item<FieldType>
                            label="用户名"
                            name="username"
                            rules={[{ required: true, message: '请输入用户名!' }]}
                            >
                            <Input />
                            </Form.Item>

                            <Form.Item<FieldType>
                            label="密码"
                            name="password"
                            rules={[{ required: true, message: '请输入密码!' }]}
                            >
                            <Input.Password />
                            </Form.Item>

                            <Form.Item label={null}>
                            <Button htmlType="submit" className="login-btn" style={{width:"100%"}} onClick={handleLogin} loading={loading}>
                                登录
                            </Button>
                            </Form.Item>
                        </Form>
                </div>
            </div>
        </div>
    </div>
  )
}
