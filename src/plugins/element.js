// src/plugins/element.js
import '@/assets/element-size.css/element-size.css'
import '@/assets/element-size.css/yemian.css'

import Vue from 'vue'
import {
  // 导航菜单相关
  Dropdown,
  DropdownMenu,
  DropdownItem,
  Menu,
  Submenu,
  MenuItem,
  
  // 表单相关
  Button,
  Input,
  Select,
  Option,
  Radio,
  Checkbox,
  Switch,
  
  // 弹窗相关
  Dialog,
  Message,
  MessageBox,
  Notification,
  
  // 布局相关
  Row,
  Col,
  Container,
  Header,
  Aside,
  Main,
  Footer,
  
  // 数据展示
  Table,
  TableColumn,
  Pagination,
  Tag,
  Card,
  
  // 反馈
  Loading,
  Alert,
  
  // 其他
  Tooltip,
  Popover
} from 'element-ui'

// 注册组件
Vue.use(Dropdown)
Vue.use(DropdownMenu)
Vue.use(DropdownItem)
Vue.use(Menu)
Vue.use(Submenu)
Vue.use(MenuItem)

Vue.use(Button)
Vue.use(Input)
Vue.use(Select)
Vue.use(Option)
Vue.use(Radio)
Vue.use(Checkbox)
Vue.use(Switch)

Vue.use(Dialog)
Vue.use(Row)
Vue.use(Col)
Vue.use(Container)
Vue.use(Header)
Vue.use(Aside)
Vue.use(Main)
Vue.use(Footer)

Vue.use(Table)
Vue.use(TableColumn)
Vue.use(Pagination)
Vue.use(Tag)
Vue.use(Card)

Vue.use(Loading)
Vue.use(Alert)
Vue.use(Tooltip)
Vue.use(Popover)

// 注册全局方法
Vue.prototype.$message = Message
Vue.prototype.$confirm = MessageBox.confirm
Vue.prototype.$alert = MessageBox.alert
Vue.prototype.$prompt = MessageBox.prompt
Vue.prototype.$notify = Notification

// 注册指令
Vue.use(Loading.directive)

