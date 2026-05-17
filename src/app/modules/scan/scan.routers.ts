import {Routes} from '@angular/router';
import {ScanMembersComponent} from "./group/scan-member-group/scanMembers.component";
import {ReactComponent} from "./post/scan-react-post/react.component";
import {CommentComponent} from "./post/scan-comment-post/comment.component";
import {ScanGroupsComponent} from "./group/scan-group-keyword/scanGroups.component";
import {ScanFanpageComponent} from "./fanpage/scan-page-keyword/scanFanpage.component";
import {ScanFanpageFollowersComponent} from "./fanpage/scan-page-follower/scanFanpageFollowers.component";
import {ScanPostComponent} from "./post/scan-post-keyword/scanPost.component";
import {ScanFanpageFollowingComponent} from "./fanpage/scan-page-following/scanFanpageFollowing.component";
export default [
  {
    path: 'group',
    children: [
      { path: 'scan-members', component: ScanMembersComponent },
      { path: 'scan-groups', component: ScanGroupsComponent },
    ]
  },
  {
    path: 'post',
    children: [
      { path: 'scan-post', component: ScanPostComponent },
      { path: 'scan-react-post', component: ReactComponent },
      { path: 'scan-comment-post', component: CommentComponent },
    ]
  },
  {
    path: 'fanpage',
    children: [
      { path: 'scan-fanpage', component: ScanFanpageComponent },
      { path: 'scan-followers-page', component: ScanFanpageFollowersComponent },
      { path: 'scan-following-page', component: ScanFanpageFollowingComponent },
    ]
  }
] as Routes
