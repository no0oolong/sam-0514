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
import ChangeVideo from '@/common/components/gallery/ChangeVideoModal';
import useMessagesSnackbar from '@/common/components/snackbar/useDemoMessagesSnackbar';
import {useEffect, useRef} from 'react';

export default function FirstClickView() {
  const isFirstClickMessageShown = useRef(false);
  const {enqueueMessage} = useMessagesSnackbar();

  useEffect(() => {
    if (!isFirstClickMessageShown.current) {
      isFirstClickMessageShown.current = true;
      enqueueMessage('firstClick');
    }
  }, [enqueueMessage]);

  return (
    <div className="w-full h-full flex flex-col px-8 py-9">
      <div className="grow flex flex-col gap-6">
        <div className="inline-flex w-fit items-center rounded-full bg-white px-4 py-1 text-sm font-semibold text-black">
          1/3
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl font-semibold leading-snug">
            点击视频中的目标
            <br />
            开始标注
          </h2>
          <p className="!text-gray-60 leading-7">
            选择需要分割的对象，系统会在整段视频中自动跟踪，并在本地生成可检查的分割蒙版。
          </p>
        </div>
        <p className="rounded-xl border border-graydark-700 bg-black/30 px-5 py-4 text-gray-300 leading-7">
          第一步：直接点击右侧视频画面中的目标对象。
        </p>
      </div>
      <div className="flex items-center">
        <ChangeVideo />
      </div>
    </div>
  );
}
