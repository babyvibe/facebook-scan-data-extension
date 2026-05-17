import {NavigationItem} from "../components/navigation/navigation.types";

export const navigationACL: NavigationItem[] = [
  {
    id: 'find-uid',
    title: 'Quét UID',
    type: 'basic',
    link: '/tool/find-uid',
    icon: 'fa-brands fa-searchengin',
  },
  {
    id: 'group',
    title: 'Quét data group',
    type: 'collapsable',
    icon: 'fa-duotone fa-users',
    children: [
      { id: 'scan-groups', title: 'Quét nhóm theo từ khoá', type: 'basic', link: '/scan/group/scan-groups' },
      { id: 'scan-members', title: 'Quét thành viên nhóm', type: 'basic', link: '/scan/group/scan-members' },
    ]
  },
  {
    id: 'post',
    title: 'Quét data bài viết',
    type: 'collapsable',
    icon: 'fa-duotone fa-newspaper',
    children: [
      { id: 'scan-post', title: 'Quét bài viết theo từ khóa', type: 'basic', link: '/scan/post/scan-post' },
      { id: 'react', title: 'Quét danh sách thả cảm xúc', type: 'basic', link: '/scan/post/scan-react-post' },
      { id: 'comment', title: 'Quét danh sách bình luận', type: 'basic', link: '/scan/post/scan-comment-post' },
    ],
  },
  {
    id: 'fanpage',
    title: 'Quét data fanpage',
    type: 'collapsable',
    icon: 'fa-brands fa-facebook-f',
    children: [
      { id: 'scan-fanpage', title: 'Quét fanpage theo từ khóa', type: 'basic', link: '/scan/fanpage/scan-fanpage' },
      { id: 'scan-followers-page', title: 'Quét danh sách theo dõi page', type: 'basic', link: '/scan/fanpage/scan-followers-page' },
      { id: 'scan-following-page', title: 'Quét danh sách page theo dõi', type: 'basic', link: '/scan/fanpage/scan-following-page' },
    ]
  },
];
