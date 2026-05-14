/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import ChangeVideoModal from '@/common/components/gallery/ChangeVideoModal';
import {spacing} from '@/theme/tokens.stylex';
import {ImageCopy} from '@carbon/icons-react';
import stylex from '@stylexjs/stylex';
import {Button} from 'react-daisyui';

const styles = stylex.create({
  container: {
    position: 'relative',
    backgroundColor: '#000',
    padding: spacing[5],
    paddingVertical: spacing[6],
    display: 'flex',
    flexDirection: 'column',
    gap: spacing[4],
  },
});

export default function MobileFirstClickBanner() {
  return (
    <div {...stylex.props(styles.container)}>
      <div className="flex text-white text-lg">
        点击视频中的目标开始标注
      </div>
      <div className="text-sm text-[#A7B3BF]">
        <p>
          选择对象后，系统会自动跟踪整段视频，并支持继续添加视觉效果。
        </p>
      </div>
      <div className="flex items-center">
        <ChangeVideoModal
          videoGalleryModalTrigger={MobileVideoGalleryModalTrigger}
          showUploadInGallery={true}
        />
      </div>
    </div>
  );
}

type MobileVideoGalleryModalTriggerProps = {
  onClick: () => void;
};

function MobileVideoGalleryModalTrigger({
  onClick,
}: MobileVideoGalleryModalTriggerProps) {
  return (
    <Button
      color="ghost"
      startIcon={<ImageCopy size={20} />}
      onClick={onClick}
      className="text-white p-0">
      更换视频
    </Button>
  );
}
